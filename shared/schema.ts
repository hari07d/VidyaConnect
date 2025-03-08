import { pgTable, text, serial, varchar, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Admin Users table
export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Existing tables with additional timestamps and admin tracking
export const templeSchedules = pgTable("temple_schedules", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  time: text("time").notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

export const educationalPrograms = pgTable("educational_programs", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  duration: text("duration").notNull(),
  eligibility: text("eligibility").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

export const socialActivities = pgTable("social_activities", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  date: text("date").notNull(),
  impact: text("impact").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

// Keep existing contact messages table
export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Admin user schema
export const insertAdminSchema = createInsertSchema(adminUsers).pick({
  username: true,
  password: true,
});

// Update existing schemas with new fields
export const insertScheduleSchema = createInsertSchema(templeSchedules).pick({
  title: true,
  time: true,
  description: true,
});

export const insertProgramSchema = createInsertSchema(educationalPrograms).pick({
  name: true,
  description: true,
  duration: true,
  eligibility: true,
});

export const insertActivitySchema = createInsertSchema(socialActivities).pick({
  title: true,
  description: true,
  date: true,
  impact: true,
});

export const insertContactSchema = createInsertSchema(contactMessages).pick({
  name: true,
  email: true,
  message: true,
});

// Export types
export type AdminUser = typeof adminUsers.$inferSelect;
export type Schedule = typeof templeSchedules.$inferSelect;
export type Program = typeof educationalPrograms.$inferSelect;
export type Activity = typeof socialActivities.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;

export type InsertAdmin = z.infer<typeof insertAdminSchema>;
export type InsertSchedule = z.infer<typeof insertScheduleSchema>;
export type InsertProgram = z.infer<typeof insertProgramSchema>;
export type InsertActivity = z.infer<typeof insertActivitySchema>;
export type InsertContact = z.infer<typeof insertContactSchema>;