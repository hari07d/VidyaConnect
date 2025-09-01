import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import * as bcrypt from "bcryptjs";
import { storage } from "./storage";
import { otpService } from "./services/otpService";
import MemoryStore from "memorystore";
import pgSession from "connect-pg-simple";
import { pool } from "./db";
import { userLoginSchema, otpRequestSchema, otpVerifySchema, insertUserSchema } from "@shared/schema";
import type { UserLogin, OtpRequest, OtpVerify, InsertUser } from "@shared/schema";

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
      // Validate request body
      const validationResult = insertUserSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Validation failed", 
          errors: validationResult.error.errors 
        });
      }

      const userData = validationResult.data;
      const identifier = userData.email || userData.mobileNumber!;
      console.log("User registration attempt:", identifier);

      // Check if user already exists
      const existingUser = await storage.getUserByIdentifier(identifier);
      if (existingUser) {
        console.log("User registration failed - user exists:", identifier);
        return res.status(400).json({ message: "User already exists" });
      }

      // Create new user
      const newUser = await storage.createUser(userData);

      // Set user session
      req.session.user = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name
      };

      // Remove password from response
      const { password: _, ...userResponse } = newUser;
      console.log("User registration successful:", identifier);
      res.status(201).json(userResponse);
    } catch (error) {
      console.error("User registration error:", error);
      res.status(500).json({ message: "Failed to register user" });
    }
  });

  // Enhanced login - supports both password and prepares for OTP
  app.post("/api/users/login", async (req, res) => {
    try {
      // Validate request body
      const validationResult = userLoginSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Validation failed", 
          errors: validationResult.error.errors 
        });
      }

      const { identifier, password, loginMethod } = validationResult.data;
      console.log("User login attempt:", identifier, "method:", loginMethod);

      let user = null;

      if (loginMethod === "password") {
        // Password-based login
        if (!password) {
          return res.status(400).json({ message: "Password is required for password login" });
        }
        user = await storage.verifyUserByIdentifier(identifier, password);
      } else {
        // This endpoint doesn't handle OTP verification directly
        // OTP verification is handled by separate endpoint
        return res.status(400).json({ message: "Use /api/users/verify-otp for OTP login" });
      }

      if (!user) {
        console.log("User login failed:", identifier);
        return res.status(401).json({ message: "Invalid credentials" });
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
      console.log("User login successful:", identifier);
      res.json(userResponse);
    } catch (error) {
      console.error("User login error:", error);
      res.status(500).json({ message: "Failed to login user" });
    }
  });

  // Request OTP for login/registration
  app.post("/api/users/request-otp", async (req, res) => {
    try {
      // Validate request body
      const validationResult = otpRequestSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Validation failed", 
          errors: validationResult.error.errors 
        });
      }

      const { identifier, type } = validationResult.data;
      console.log("OTP request:", identifier, "type:", type);

      // Validate identifier format
      const validation = otpService.validateIdentifier(identifier);
      if (!validation.isValid) {
        return res.status(400).json({ message: "Invalid email or phone number format" });
      }

      // For registration, check if user doesn't exist
      if (type === "register") {
        const existingUser = await storage.getUserByIdentifier(identifier);
        if (existingUser) {
          return res.status(400).json({ message: "User already exists" });
        }
      }

      // For login/reset, check if user exists
      if (type === "login" || type === "reset") {
        const existingUser = await storage.getUserByIdentifier(identifier);
        if (!existingUser) {
          return res.status(404).json({ message: "User not found" });
        }
      }

      // Generate and send OTP
      const otp = await otpService.createOtp(identifier, type);
      
      // Try to find user to enable dual delivery
      const user = await storage.getUserByIdentifier(identifier);
      
      if (user && user.email && user.mobileNumber) {
        // User has both email and phone - send to both channels
        console.log("User found with both email and phone - enabling dual OTP delivery");
        const results = await otpService.sendDualOtp(user.email, user.mobileNumber, otp, type);
        
        if (results.emailSent || results.smsSent) {
          let message = 'OTP has been sent to your ';
          let channels = [];
          if (results.emailSent) channels.push('email');
          if (results.smsSent) channels.push('phone');
          message += channels.join(' and ');
          
          console.log("Dual OTP sent successfully to:", identifier);
          res.json({ 
            message,
            identifierType: 'dual',
            channels: { email: results.emailSent, sms: results.smsSent }
          });
        } else {
          res.status(500).json({ message: "Failed to send OTP to any channel" });
        }
      } else {
        // Fallback to single channel delivery
        const otpSent = await otpService.sendOtp(identifier, otp, type);

        if (otpSent) {
          console.log("OTP sent successfully to:", identifier);
          res.json({ 
            message: `OTP has been sent to your ${validation.type}`,
            identifierType: validation.type 
          });
        } else {
          console.error("Failed to send OTP to:", identifier);
          res.status(500).json({ message: "Failed to send OTP" });
        }
      }
    } catch (error) {
      console.error("OTP request error:", error);
      res.status(500).json({ message: "Failed to process OTP request" });
    }
  });

  // Verify OTP and complete authentication
  app.post("/api/users/verify-otp", async (req, res) => {
    try {
      // Validate request body
      const validationResult = otpVerifySchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Validation failed", 
          errors: validationResult.error.errors 
        });
      }

      const { identifier, otp, type } = validationResult.data;
      console.log("OTP verification:", identifier, "type:", type);

      // Verify OTP
      const isValid = await otpService.verifyOtp(identifier, otp, type);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid or expired OTP" });
      }

      // Get user
      const user = await storage.getUserByIdentifier(identifier);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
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
      console.log("OTP verification successful:", identifier);
      res.json(userResponse);
    } catch (error) {
      console.error("OTP verification error:", error);
      res.status(500).json({ message: "Failed to verify OTP" });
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

      // Generate a secure reset token
      const crypto = require('crypto');
      const resetToken = crypto.randomBytes(32).toString('hex');
      const resetExpiry = new Date(Date.now() + 3600000); // 1 hour from now

      // Store reset token
      await storage.setUserResetToken(user.id, resetToken, resetExpiry);

      const resetLink = `${req.protocol}://${req.get('host')}/users/reset-password?token=${resetToken}`;
      
      // Try to send email
      try {
        const { sendEmail, generatePasswordResetEmail } = require('./services/email');
        const { html, text } = generatePasswordResetEmail(resetLink, email);
        
        const emailSent = await sendEmail({
          to: email,
          subject: '🕉️ Temple Management - Password Reset Request',
          html,
          text
        });

        if (emailSent) {
          console.log(`Password reset email sent to ${email}`);
          res.json({ 
            message: "Password reset instructions have been sent to your email address. Please check your inbox."
          });
        } else {
          throw new Error("Email service returned false");
        }
      } catch (emailError) {
        console.error("Failed to send email:", emailError);
        
        // Fallback to development mode if email fails
        console.log(`🔗 Fallback Password Reset Link: ${resetLink}`);
        res.json({ 
          message: "Password reset instructions have been prepared. Email service is currently unavailable.",
          resetLink: resetLink,
          developmentNote: "Use the link above to reset your password."
        });
      }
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