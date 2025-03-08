import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertScheduleSchema, insertProgramSchema, insertActivitySchema } from "@shared/schema";
import { z } from "zod";

// Authentication middleware
const authenticateAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Basic ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const [username, password] = Buffer.from(authHeader.slice(6), "base64")
      .toString()
      .split(":");
    const admin = await storage.verifyAdmin(username, password);
    if (!admin) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    (req as any).admin = admin;
    next();
  } catch (error) {
    res.status(500).json({ message: "Authentication error" });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Admin authentication
  app.post("/api/admin/login", async (req, res) => {
    const { username, password } = req.body;
    try {
      const admin = await storage.verifyAdmin(username, password);
      if (!admin) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      res.json({ message: "Login successful" });
    } catch (error) {
      res.status(500).json({ message: "Login error" });
    }
  });

  // Temple Schedules
  app.get("/api/schedules", async (_req, res) => {
    const schedules = await storage.getAllSchedules();
    res.json(schedules);
  });

  app.post("/api/admin/schedules", authenticateAdmin, async (req, res) => {
    try {
      const data = insertScheduleSchema.parse(req.body);
      const schedule = await storage.createSchedule(data, (req as any).admin.id);
      res.json(schedule);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create schedule" });
      }
    }
  });

  app.put("/api/admin/schedules/:id", authenticateAdmin, async (req, res) => {
    try {
      const data = insertScheduleSchema.parse(req.body);
      const schedule = await storage.updateSchedule(Number(req.params.id), data);
      res.json(schedule);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update schedule" });
      }
    }
  });

  app.delete("/api/admin/schedules/:id", authenticateAdmin, async (req, res) => {
    try {
      await storage.deleteSchedule(Number(req.params.id));
      res.json({ message: "Schedule deleted" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete schedule" });
    }
  });

  // Educational Programs
  app.get("/api/programs", async (_req, res) => {
    const programs = await storage.getAllPrograms();
    res.json(programs);
  });

  app.post("/api/admin/programs", authenticateAdmin, async (req, res) => {
    try {
      const data = insertProgramSchema.parse(req.body);
      const program = await storage.createProgram(data, (req as any).admin.id);
      res.json(program);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create program" });
      }
    }
  });

  app.put("/api/admin/programs/:id", authenticateAdmin, async (req, res) => {
    try {
      const data = insertProgramSchema.parse(req.body);
      const program = await storage.updateProgram(Number(req.params.id), data);
      res.json(program);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update program" });
      }
    }
  });

  app.delete("/api/admin/programs/:id", authenticateAdmin, async (req, res) => {
    try {
      await storage.deleteProgram(Number(req.params.id));
      res.json({ message: "Program deleted" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete program" });
    }
  });

  // Social Activities
  app.get("/api/activities", async (_req, res) => {
    const activities = await storage.getAllActivities();
    res.json(activities);
  });

  app.post("/api/admin/activities", authenticateAdmin, async (req, res) => {
    try {
      const data = insertActivitySchema.parse(req.body);
      const activity = await storage.createActivity(data, (req as any).admin.id);
      res.json(activity);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create activity" });
      }
    }
  });

  app.put("/api/admin/activities/:id", authenticateAdmin, async (req, res) => {
    try {
      const data = insertActivitySchema.parse(req.body);
      const activity = await storage.updateActivity(Number(req.params.id), data);
      res.json(activity);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update activity" });
      }
    }
  });

  app.delete("/api/admin/activities/:id", authenticateAdmin, async (req, res) => {
    try {
      await storage.deleteActivity(Number(req.params.id));
      res.json({ message: "Activity deleted" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete activity" });
    }
  });

  // Contact Form
  app.post("/api/contact", async (req, res) => {
    const message = await storage.createContactMessage(req.body);
    res.json(message);
  });

  const httpServer = createServer(app);
  return httpServer;
}