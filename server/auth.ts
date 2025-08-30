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
}