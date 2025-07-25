import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import * as bcrypt from "bcryptjs";
import { storage } from "./storage";
import MemoryStore from "memorystore";

const MemoryStoreSession = MemoryStore(session);

export function setupAuth(app: Express) {
  const sessionSettings: session.SessionOptions = {
    secret: "your-secret-key",
    resave: false,
    saveUninitialized: false,
    store: new MemoryStoreSession({
      checkPeriod: 86400000, // prune expired entries every 24h
    }),
    cookie: {
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      httpOnly: true,
      sameSite: 'lax'
    },
  };

  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        console.log("Attempting login for username:", username);
        const admin = await storage.getAdminByUsername(username);

        if (!admin) {
          console.log("Admin not found");
          return done(null, false, { message: "Invalid credentials" });
        }

        const isValid = await bcrypt.compare(password, admin.password);
        console.log("Password validation:", isValid);

        if (!isValid) {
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
      console.log("Deserializing user:", id);
      const admin = await storage.getAdminByUsername("admin");
      if (!admin) {
        console.log("Admin not found during deserialization");
        return done(null, false);
      }
      console.log("Deserialized admin:", admin.id);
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
        res.json({
          message: "Login successful",
          admin: {
            id: user.id,
            username: user.username
          }
        });
      });
    })(req, res, next);
  });

  app.post("/api/admin/logout", (req, res) => {
    console.log("Logout request received");
    req.logout(() => {
      res.sendStatus(200);
    });
  });

  app.get("/api/admin/users", requireAuth, async (req, res) => {
    try {
      const users = await storage.getAllAdminUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch admin users" });
    }
  });

  app.post("/api/admin/users", requireAuth, async (req, res) => {
    try {
      const { username, password } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);
      const admin = await storage.createAdmin({ username, password: hashedPassword });
      res.json(admin);
    } catch (error) {
      res.status(500).json({ message: "Failed to create admin user" });
    }
  });

  app.delete("/api/admin/users/:id", requireAuth, async (req, res) => {
    try {
      await storage.deleteAdminUser(parseInt(req.params.id));
      res.sendStatus(200);
    } catch (error) {
      res.status(500).json({ message: "Failed to delete admin user" });
    }
  });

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