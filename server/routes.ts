import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Temple Schedules
  app.get("/api/schedules", async (_req, res) => {
    const schedules = await storage.getAllSchedules();
    res.json(schedules);
  });

  // Educational Programs
  app.get("/api/programs", async (_req, res) => {
    const programs = await storage.getAllPrograms();
    res.json(programs);
  });

  // Social Activities
  app.get("/api/activities", async (_req, res) => {
    const activities = await storage.getAllActivities();
    res.json(activities);
  });

  // Contact Form
  app.post("/api/contact", async (req, res) => {
    const message = await storage.createContactMessage(req.body);
    res.json(message);
  });

  const httpServer = createServer(app);
  return httpServer;
}
