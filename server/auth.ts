import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import * as bcrypt from "bcryptjs";
import { storage } from "./storage";
import MemoryStore from "memorystore";
import pgSession from "connect-pg-simple";
import { pool } from "./db";

const MemoryStoreSession = MemoryStore(session);
const PostgreSQLStore = pgSession(session);

export function setupAuth(app: Express) {
  // Use PostgreSQL for session storage in production/persistent mode, MemoryStore for development
  const usePostgreSQLSessions = true; // Set to true for persistent sessions
  
  const sessionStore = usePostgreSQLSessions 
    ? new PostgreSQLStore({
        pool: pool,
        tableName: 'session',
        createTableIfMissing: true,
      })
    : new MemoryStoreSession({
        checkPeriod: 86400000, // prune expired entries every 24h
      });

  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET || "temple-management-secret-key-change-in-production",
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days for persistent login
      httpOnly: true,
      sameSite: 'lax'
    },
  };

  console.log(`Session storage: ${usePostgreSQLSessions ? 'PostgreSQL (persistent)' : 'Memory (temporary)'}`);
  console.log(`Session max age: ${sessionSettings.cookie?.maxAge} ms (${(sessionSettings.cookie?.maxAge as number) / (1000 * 60 * 60 * 24)} days)`);

  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        console.log("Attempting login for username:", username);
        const admin = await storage.verifyAdmin(username, password);

        if (!admin) {
          console.log("Invalid credentials for:", username);
          return done(null, false, { message: "Invalid credentials" });
        }

        console.log("Login successful for:", username);
        return done(null, admin);
      } catch (error) {
        console.error("Login error:", error);
        return done(error);
      }
    })
  );

  passport.serializeUser((user: any, done) => {
    console.log("Serializing user:", user.id);
    done(null, user.id);
  });

  passport.deserializeUser(async (id: number, done) => {
    try {
      console.log("Deserializing user with ID:", id);
      const admin = await storage.getAdminById(id);
      if (!admin) {
        console.log("Admin not found during deserialization for ID:", id);
        return done(null, false);
      }
      console.log("Deserialized admin:", admin.id, admin.username);
      done(null, admin);
    } catch (error) {
      console.error("Deserialization error:", error);
      done(error);
    }
  });

  // Define requireAuth middleware
  const requireAuth = (req: any, res: any, next: any) => {
    console.log("Checking auth:", req.isAuthenticated());
    if (req.isAuthenticated()) {
      return next();
    }
    res.status(401).json({ message: "Authentication required" });
  };

  // Admin routes
  app.post("/api/admin/login", (req, res, next) => {
    console.log("Login attempt:", req.body.username);
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) {
        console.error("Login error:", err);
        return next(err);
      }
      if (!user) {
        console.log("Login failed:", info.message);
        return res.status(401).json({ message: info.message });
      }
      req.logIn(user, (err) => {
        if (err) {
          console.error("Session error:", err);
          return next(err);
        }
        console.log("Login successful, session established");
        res.json(user);
      });
    })(req, res, next);
  });

  app.post("/api/admin/logout", (req, res) => {
    console.log("Logout request received");
    req.logout(() => {
      res.sendStatus(200);
    });
  });

  // Authentication status endpoint for frontend
  app.get("/api/auth/status", (req, res) => {
    console.log("Auth status check:", req.isAuthenticated());
    if (req.isAuthenticated() && req.user) {
      res.json({
        isAuthenticated: true,
        userInfo: {
          id: (req.user as any).id,
          username: (req.user as any).username
        }
      });
    } else {
      res.json({
        isAuthenticated: false,
        userInfo: null
      });
    }
  });

  // NOTE: Admin user management routes are handled in routes.ts

  app.get("/api/admin/staff", requireAuth, async (req, res) => {
    try {
      const staff = await storage.getAllStaffUsers();
      res.json(staff);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch staff users" });
    }
  });

  app.post("/api/admin/staff", requireAuth, async (req, res) => {
    try {
      const { username, password, role, department } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);
      const staff = await storage.createStaffUser({
        username,
        password: hashedPassword,
        role,
        department,
      });
      res.json(staff);
    } catch (error) {
      res.status(500).json({ message: "Failed to create staff user" });
    }
  });

  app.delete("/api/admin/staff/:id", requireAuth, async (req, res) => {
    try {
      await storage.deleteStaffUser(parseInt(req.params.id));
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ message: "Failed to delete staff user" });
    }
  });

  // User Authentication for Seva App (separate from admin)
  app.post("/api/users/register", async (req, res) => {
    try {
      const { email, password, name, mobileNumber } = req.body;
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists with this email" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user
      const user = await storage.createUser({
        email,
        password: hashedPassword,
        name,
        mobileNumber,
      });

      // Remove password from response
      const { password: _, ...userResponse } = user;
      console.log("User registered successfully:", email);
      res.status(201).json(userResponse);
    } catch (error) {
      console.error("User registration error:", error);
      res.status(500).json({ message: "Failed to register user" });
    }
  });

  app.post("/api/users/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      console.log("User login attempt:", email);

      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      const user = await storage.verifyUser(email, password);
      if (!user) {
        console.log("User login failed:", email);
        return res.status(401).json({ message: "Invalid email or password" });
      }

      // Update last login
      await storage.updateUserLastLogin(user.id);

      // Set user session
      req.session.user = {
        id: user.id,
        email: user.email,
        name: user.name
      };

      // Remove password from response
      const { password: _, ...userResponse } = user;
      console.log("User login successful:", email);
      res.json(userResponse);
    } catch (error) {
      console.error("User login error:", error);
      res.status(500).json({ message: "Failed to login user" });
    }
  });

  app.post("/api/users/logout", (req, res) => {
    console.log("User logout request received");
    req.session.user = undefined;
    res.sendStatus(200);
  });

  app.get("/api/users/profile/:id", async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const user = await storage.getUserById(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Remove password from response
      const { password: _, ...userResponse } = user;
      res.json(userResponse);
    } catch (error) {
      console.error("Get user profile error:", error);
      res.status(500).json({ message: "Failed to get user profile" });
    }
  });

  // Password reset request
  app.post("/api/users/forgot-password", async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const user = await storage.getUserByEmail(email);
      if (!user) {
        // For security, don't reveal if user exists
        return res.json({ message: "If an account with this email exists, you will receive password reset instructions." });
      }

      // Generate a simple reset token (in production, use crypto.randomBytes)
      const resetToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      const resetExpiry = new Date(Date.now() + 3600000); // 1 hour from now

      // Store reset token
      await storage.setUserResetToken(user.id, resetToken, resetExpiry);

      console.log(`Password reset requested for ${email}. Reset token: ${resetToken}`);
      
      // For development: Show the reset link in the response
      // In production, you would send this via email instead
      const resetLink = `${req.protocol}://${req.get('host')}/users/reset-password?token=${resetToken}`;
      console.log(`🔗 Password Reset Link: ${resetLink}`);
      
      // For development purposes, return the reset link in the response
      // Remove this in production and send via email instead
      res.json({ 
        message: "Password reset instructions have been prepared.",
        // Development only - remove in production
        resetLink: resetLink,
        developmentNote: "In development mode - use the link above to reset your password. In production, this would be sent via email."
      });
    } catch (error) {
      console.error("Password reset request error:", error);
      res.status(500).json({ message: "Failed to process password reset request" });
    }
  });

  // Password reset
  app.post("/api/users/reset-password", async (req, res) => {
    try {
      const { token, newPassword } = req.body;
      
      if (!token || !newPassword) {
        return res.status(400).json({ message: "Token and new password are required" });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters long" });
      }

      const user = await storage.getUserByResetToken(token);
      if (!user) {
        return res.status(400).json({ message: "Invalid or expired reset token" });
      }

      // Hash new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // Update password and clear reset token
      await storage.updateUserPassword(user.id, hashedPassword);
      await storage.clearUserResetToken(user.id);

      console.log(`Password successfully reset for user ID: ${user.id}`);
      res.json({ message: "Password has been reset successfully. You can now log in with your new password." });
    } catch (error) {
      console.error("Password reset error:", error);
      res.status(500).json({ message: "Failed to reset password" });
    }
  });
}