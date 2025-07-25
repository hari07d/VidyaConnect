import { pgTable, text, serial, varchar, timestamp, boolean, jsonb, integer, date, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Type for JSON
export type Json = Record<string, any> | any[];

// Admin Users table
export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  mobileNumber: varchar("mobile_number", { length: 15 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// Admin user schema
export const insertAdminSchema = createInsertSchema(adminUsers).pick({
  username: true,
  password: true,
  mobileNumber: true,
});

// Admin user interface
export interface AdminUserInterface {
  id: number;
  username: string;
  mobileNumber?: string;
  createdAt: string;
}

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

// New tables for user journey mapping
export const userPreferences = pgTable("user_preferences", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  preferences: jsonb("preferences").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Onboarding progress tracking
export const userOnboarding = pgTable("user_onboarding", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull().unique(),
  completedSteps: jsonb("completed_steps").notNull().default([]),
  currentStep: varchar("current_step", { length: 100 }).notNull().default('welcome'),
  isCompleted: boolean("is_completed").notNull().default(false),
  preferences: jsonb("preferences").notNull().default({}),
  lastActivity: timestamp("last_activity").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const journeyTracking = pgTable("journey_tracking", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  pageVisited: text("page_visited").notNull(),
  timeSpent: integer("time_spent").notNull(),
  interactionType: text("interaction_type").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const personalizedContent = pgTable("personalized_content", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  contentType: text("content_type").notNull(),
  priority: integer("priority").notNull(),
  customization: jsonb("customization").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// New tables for feedback survey
export const feedbackSurveys = pgTable("feedback_surveys", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

export const surveyQuestions = pgTable("survey_questions", {
  id: serial("id").primaryKey(),
  surveyId: serial("survey_id").references(() => feedbackSurveys.id),
  question: text("question").notNull(),
  type: text("type").notNull(), // rating, text, multiple-choice
  options: jsonb("options"), // For multiple choice questions
  required: boolean("required").notNull().default(true),
  order: integer("order").notNull(),
});

export const surveyResponses = pgTable("survey_responses", {
  id: serial("id").primaryKey(),
  surveyId: serial("survey_id").references(() => feedbackSurveys.id),
  questionId: serial("question_id").references(() => surveyQuestions.id),
  userId: varchar("user_id", { length: 255 }).notNull(),
  response: jsonb("response").notNull(), // Store rating/text/selection
  createdAt: timestamp("created_at").defaultNow(),
});

// New Fitness related tables
export const fitnessPrograms = pgTable("fitness_programs", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  difficulty: text("difficulty").notNull(), // beginner, intermediate, advanced
  duration: text("duration").notNull(),
  category: text("category").notNull(), // yoga, meditation, exercise
  benefits: text("benefits").notNull(),
  requirements: text("requirements").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

export const fitnessPreferences = pgTable("fitness_preferences", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  fitnessLevel: text("fitness_level").notNull(), // beginner, intermediate, advanced
  goals: jsonb("goals").notNull(), // array of fitness goals
  preferredCategories: jsonb("preferred_categories").notNull(), // array of preferred program categories
  timeAvailability: text("time_availability").notNull(),
  healthConditions: jsonb("health_conditions").notNull(), // array of health conditions to consider
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const fitnessRecommendations = pgTable("fitness_recommendations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  programId: serial("program_id").references(() => fitnessPrograms.id),
  matchScore: integer("match_score").notNull(), // 0-100 score indicating how well the program matches user preferences
  createdAt: timestamp("created_at").defaultNow(),
});

// New Wellness Dashboard Tables
export const wellnessMetrics = pgTable("wellness_metrics", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  date: date("date").notNull(),
  metrics: jsonb("metrics").notNull(), // Store various wellness metrics
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const wellnessGoals = pgTable("wellness_goals", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  targetDate: date("target_date"),
  status: text("status").notNull(), // 'in-progress', 'completed', 'abandoned'
  category: text("category").notNull(), // 'meditation', 'yoga', 'spiritual', etc.
  progress: integer("progress").notNull().default(0), // 0-100
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const wellnessProgress = pgTable("wellness_progress", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  goalId: serial("goal_id").references(() => wellnessGoals.id),
  date: date("date").notNull(),
  value: integer("value").notNull(), // Progress value (e.g., minutes meditated)
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Temple Devotees/Users
export const devotees = pgTable("devotees", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  dateOfBirth: date("date_of_birth"),
  gender: text("gender"),
  address: text("address"),
  city: text("city"),
  state: text("state"),
  country: text("country").default("India"),
  pincode: varchar("pincode", { length: 10 }),
  devoteeGroup: text("devotee_group").notNull(),
  mobileNumber: varchar("mobile_number", { length: 15 }).notNull(),
  whatsappNumber: varchar("whatsapp_number", { length: 15 }),
  rashi: text("rashi").notNull(),
  nakshatra: text("nakshatra").notNull(),
  gotra: text("gotra").notNull(),
  preferredLanguage: text("preferred_language").default("en"),
  profilePicture: text("profile_picture"),
  isActive: boolean("is_active").default(true).notNull(),
  lastVisit: date("last_visit"),
  familyMembers: jsonb("family_members").default([]),
  specialNotes: text("special_notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Seva Groups (Categories)
export const sevaGroups = pgTable("seva_groups", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  images: jsonb("images").notNull(), // Array of image URLs/paths
  isEnabled: boolean("is_enabled").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

// Seva Items
export const sevaItems = pgTable("seva_items", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  groupId: serial("group_id").references(() => sevaGroups.id),
  sevaType: text("seva_type").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  sevaTime: text("seva_time").notNull(),
  instructions: text("instructions"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

// Seva Bookings
export const sevaBookings = pgTable("seva_bookings", {
  id: serial("id").primaryKey(),
  devoteeId: serial("devotee_id").references(() => devotees.id),
  sevaItemId: serial("seva_item_id").references(() => sevaItems.id),
  bookingDate: date("booking_date").notNull(),
  sevaDate: date("seva_date").notNull(),
  sevaTime: text("seva_time").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  paymentType: text("payment_type").notNull(), // CC Avenue/CASH
  transactionId: text("transaction_id"), // Transaction ID or Cheque No
  status: text("status").notNull().default('pending'), // pending, confirmed, completed, cancelled
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Donations
export const donations = pgTable("donations", {
  id: serial("id").primaryKey(),
  devoteeId: serial("devotee_id").references(() => devotees.id),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  purpose: text("purpose"),
  paymentType: text("payment_type").notNull(), // cash, check, online, stripe
  transactionId: text("transaction_id"),
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  stripeCustomerId: text("stripe_customer_id"),
  receiptNumber: text("receipt_number"),
  receiptUrl: text("receipt_url"),
  panNumber: text("pan_number"),
  taxBenefits: boolean("tax_benefits").default(false),
  category: text("category").default("general"), // general, project, etc.
  projectId: integer("project_id"), // Optional reference to a specific project
  status: text("status").default("completed").notNull(), // pending, completed, refunded, failed
  isRecurring: boolean("is_recurring").default(false).notNull(),
  frequency: text("frequency"), // monthly, quarterly, yearly (for recurring)
  notes: text("notes"),
  date: date("date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Projects
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  status: text("status").notNull(), // upcoming, ongoing, completed
  startDate: date("start_date"),
  endDate: date("end_date"),
  images: jsonb("images"), // Array of image URLs/paths
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

// Gallery
export const gallery = pgTable("gallery", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

// Events
export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  date: date("date").notNull(),
  time: text("time").notNull(),
  venue: text("venue"),
  images: jsonb("images"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

// Notifications
export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  type: text("type").notNull(), // general, event, seva, etc.
  status: text("status").notNull().default('active'),
  validFrom: timestamp("valid_from").notNull(),
  validUntil: timestamp("valid_until"),
  createdAt: timestamp("created_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

// Calendar Blocks
export const calendarBlocks = pgTable("calendar_blocks", {
  id: serial("id").primaryKey(),
  date: date("date").notNull(),
  reason: text("reason").notNull(),
  isBlocked: boolean("is_blocked").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

// YouTube Links
export const youtubeLinks = pgTable("youtube_links", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  url: text("url").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

// Spiritual Activities Tracking
export const spiritualActivityTypes = pgTable("spiritual_activity_types", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(), // e.g., "Meditation", "Scripture Reading", "Temple Visit"
  description: text("description").notNull(),
  category: text("category").notNull(), // e.g., "Bhakti", "Jnana", "Karma"
  pointsPerUnit: integer("points_per_unit").notNull().default(10), // Points earned per unit (minute, session, etc.)
  unitType: text("unit_type").notNull(), // "minutes", "sessions", "chapters", etc.
  icon: text("icon"), // Icon name or class for frontend display
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

export const spiritualActivities = pgTable("spiritual_activities", {
  id: serial("id").primaryKey(),
  devoteeId: serial("devotee_id").references(() => devotees.id),
  activityTypeId: serial("activity_type_id").references(() => spiritualActivityTypes.id),
  title: text("title").notNull(),
  description: text("description"),
  startDate: date("start_date").notNull(),
  endDate: date("end_date"), // For ongoing activities, this can be null
  targetValue: integer("target_value").notNull(), // e.g., 30 minutes per day, 108 mantras, etc.
  currentValue: integer("current_value").notNull().default(0),
  completionPercentage: integer("completion_percentage").notNull().default(0),
  frequency: text("frequency").notNull(), // "daily", "weekly", "monthly"
  status: text("status").notNull().default("in-progress"), // "in-progress", "completed", "paused"
  pointsEarned: integer("points_earned").notNull().default(0),
  milestones: jsonb("milestones").default([]), // Array of milestone objects
  notes: text("notes"),
  reminderEnabled: boolean("reminder_enabled").default(false),
  reminderTime: text("reminder_time"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const spiritualActivityLogs = pgTable("spiritual_activity_logs", {
  id: serial("id").primaryKey(),
  activityId: serial("activity_id").references(() => spiritualActivities.id),
  devoteeId: serial("devotee_id").references(() => devotees.id),
  date: date("date").notNull(),
  value: integer("value").notNull(), // The amount completed (minutes, chapters, etc.)
  notes: text("notes"),
  pointsEarned: integer("points_earned").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const spiritualMilestones = pgTable("spiritual_milestones", {
  id: serial("id").primaryKey(),
  devoteeId: serial("devotee_id").references(() => devotees.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // "achievement", "level-up", "special"
  pointsAwarded: integer("points_awarded").notNull(),
  date: date("date").notNull(),
  relatedActivityId: integer("related_activity_id"), // Optional reference to a specific activity
  iconClass: text("icon_class"), // CSS class for displaying an icon
  createdAt: timestamp("created_at").defaultNow(),
});

export const devoteeAchievements = pgTable("devotee_achievements", {
  id: serial("id").primaryKey(),
  devoteeId: serial("devotee_id").references(() => devotees.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  pointsAwarded: integer("points_awarded").notNull(),
  awardedDate: date("awarded_date").notNull(),
  badge: text("badge"), // Path to badge image
  level: integer("level").notNull().default(1),
  isPublic: boolean("is_public").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const devoteeLevels = pgTable("devotee_levels", {
  id: serial("id").primaryKey(),
  level: integer("level").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  pointsRequired: integer("points_required").notNull(),
  benefits: jsonb("benefits"), // Array of benefits at this level
  iconClass: text("icon_class"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// LiveStream Management
export const liveStreamSettings = pgTable("live_stream_settings", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  headerTitle: text("header_title").notNull(),
  headerSubtitle: text("header_subtitle").notNull(),
  mainChannelUrl: text("main_channel_url").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

export const liveStreamChannels = pgTable("live_stream_channels", {
  id: serial("id").primaryKey(),
  settingsId: serial("settings_id").references(() => liveStreamSettings.id),
  name: text("name").notNull(),
  url: text("url").notNull(),
  description: text("description"),
  icon: text("icon").notNull(), // Lucide icon name
  color: text("color").notNull(), // Color class for button
  order: integer("order").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const liveStreamSchedules = pgTable("live_stream_schedules", {
  id: serial("id").primaryKey(),
  settingsId: serial("settings_id").references(() => liveStreamSettings.id),
  title: text("title").notNull(),
  time: text("time").notNull(),
  description: text("description"),
  type: text("type").notNull(), // morning, evening
  order: integer("order").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const liveStreamDeities = pgTable("live_stream_deities", {
  id: serial("id").primaryKey(),
  settingsId: serial("settings_id").references(() => liveStreamSettings.id),
  name: text("name").notNull(),
  imagePath: text("image_path").notNull(),
  description: text("description"),
  position: text("position").notNull(), // left, right
  order: integer("order").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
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

// New schemas for user journey mapping
export const insertPreferencesSchema = createInsertSchema(userPreferences).pick({
  userId: true,
  preferences: true,
});

export const insertOnboardingSchema = createInsertSchema(userOnboarding).pick({
  userId: true,
  completedSteps: true,
  currentStep: true,
  isCompleted: true,
  preferences: true,
});

export const insertJourneySchema = createInsertSchema(journeyTracking).pick({
  userId: true,
  pageVisited: true,
  timeSpent: true,
  interactionType: true,
});

export const insertPersonalizedContentSchema = createInsertSchema(personalizedContent).pick({
  userId: true,
  contentType: true,
  priority: true,
  customization: true,
});

// Survey schemas
export const insertSurveySchema = createInsertSchema(feedbackSurveys).pick({
  title: true,
  description: true,
  isActive: true,
});

export const insertQuestionSchema = createInsertSchema(surveyQuestions).pick({
  surveyId: true,
  question: true,
  type: true,
  options: true,
  required: true,
  order: true,
});

export const insertResponseSchema = createInsertSchema(surveyResponses).pick({
  surveyId: true,
  questionId: true,
  userId: true,
  response: true,
});

// Add new insert schemas
export const insertFitnessProgramSchema = createInsertSchema(fitnessPrograms).pick({
  name: true,
  description: true,
  difficulty: true,
  duration: true,
  category: true,
  benefits: true,
  requirements: true,
});

export const insertFitnessPreferenceSchema = createInsertSchema(fitnessPreferences).pick({
  userId: true,
  fitnessLevel: true,
  goals: true,
  preferredCategories: true,
  timeAvailability: true,
  healthConditions: true,
});

export const insertFitnessRecommendationSchema = createInsertSchema(fitnessRecommendations).pick({
  userId: true,
  programId: true,
  matchScore: true,
});

// New insert schemas for wellness
export const insertWellnessMetricSchema = createInsertSchema(wellnessMetrics).pick({
  userId: true,
  date: true,
  metrics: true,
  notes: true,
});

export const insertWellnessGoalSchema = createInsertSchema(wellnessGoals).pick({
  userId: true,
  title: true,
  description: true,
  targetDate: true,
  status: true,
  category: true,
});

export const insertWellnessProgressSchema = createInsertSchema(wellnessProgress).pick({
  userId: true,
  goalId: true,
  date: true,
  value: true,
  notes: true,
});

// Add insert schemas for new tables
export const insertDevoteeSchema = createInsertSchema(devotees).pick({
  name: true,
  email: true,
  dateOfBirth: true,
  gender: true,
  address: true,
  city: true,
  state: true,
  country: true,
  pincode: true,
  devoteeGroup: true,
  mobileNumber: true,
  whatsappNumber: true,
  rashi: true,
  nakshatra: true,
  gotra: true,
  preferredLanguage: true,
  profilePicture: true,
  familyMembers: true,
  specialNotes: true,
});

export const insertSevaGroupSchema = createInsertSchema(sevaGroups).pick({
  name: true,
  description: true,
  images: true,
  isEnabled: true,
});

export const insertSevaItemSchema = createInsertSchema(sevaItems).pick({
  name: true,
  groupId: true,
  sevaType: true,
  amount: true,
  sevaTime: true,
  instructions: true,
});

export const insertSevaBookingSchema = createInsertSchema(sevaBookings).pick({
  devoteeId: true,
  sevaItemId: true,
  bookingDate: true,
  sevaDate: true,
  sevaTime: true,
  amount: true,
  paymentType: true,
  transactionId: true,
});

export const insertDonationSchema = createInsertSchema(donations).pick({
  devoteeId: true,
  amount: true,
  purpose: true,
  paymentType: true,
  transactionId: true,
  stripePaymentIntentId: true,
  stripeCustomerId: true,
  receiptNumber: true,
  receiptUrl: true,
  panNumber: true,
  taxBenefits: true,
  category: true,
  projectId: true,
  status: true,
  isRecurring: true,
  frequency: true,
  notes: true,
  date: true,
});

export const insertProjectSchema = createInsertSchema(projects).pick({
  title: true,
  description: true,
  status: true,
  startDate: true,
  endDate: true,
  images: true,
});

// Add insert schemas for spiritual activity tracking
export const insertSpiritualActivityTypeSchema = createInsertSchema(spiritualActivityTypes).pick({
  name: true,
  description: true,
  category: true,
  pointsPerUnit: true,
  unitType: true,
  icon: true,
  isActive: true,
});

export const insertSpiritualActivitySchema = createInsertSchema(spiritualActivities).pick({
  devoteeId: true,
  activityTypeId: true,
  title: true,
  description: true,
  startDate: true,
  endDate: true,
  targetValue: true,
  currentValue: true,
  completionPercentage: true,
  frequency: true,
  status: true,
  pointsEarned: true,
  milestones: true,
  notes: true,
  reminderEnabled: true,
  reminderTime: true,
});

export const insertSpiritualActivityLogSchema = createInsertSchema(spiritualActivityLogs).pick({
  activityId: true,
  devoteeId: true,
  date: true,
  value: true,
  notes: true,
  pointsEarned: true,
});

export const insertSpiritualMilestoneSchema = createInsertSchema(spiritualMilestones).pick({
  devoteeId: true,
  title: true,
  description: true,
  category: true,
  pointsAwarded: true,
  date: true,
  relatedActivityId: true,
  iconClass: true,
});

export const insertDevoteeAchievementSchema = createInsertSchema(devoteeAchievements).pick({
  devoteeId: true,
  title: true,
  description: true,
  category: true,
  pointsAwarded: true,
  awardedDate: true,
  badge: true,
  level: true,
  isPublic: true,
});

export const insertDevoteeLevelSchema = createInsertSchema(devoteeLevels).pick({
  level: true,
  title: true,
  description: true,
  pointsRequired: true,
  benefits: true,
  iconClass: true,
});

export const insertGallerySchema = createInsertSchema(gallery).pick({
  title: true,
  description: true,
  imageUrl: true,
  category: true,
});

export const insertEventSchema = createInsertSchema(events).pick({
  title: true,
  description: true,
  date: true,
  time: true,
  venue: true,
  images: true,
});

export const insertNotificationSchema = createInsertSchema(notifications)
  .pick({
    title: true,
    message: true,
    type: true,
    status: true,
    validFrom: true,
    validUntil: true,
  })
  // Override the date validation to accept strings
  .extend({
    validFrom: z.string().or(z.date()),
    validUntil: z.string().or(z.date()).nullish(),
  })
  // Transform after validation to ensure proper Date objects
  .transform((data) => {
    // Ensure validFrom and validUntil are properly converted to Date objects
    return {
      ...data,
      validFrom: data.validFrom instanceof Date ? data.validFrom : new Date(data.validFrom),
      validUntil: data.validUntil ? 
        (data.validUntil instanceof Date ? data.validUntil : new Date(data.validUntil)) 
        : null,
    };
  });

export const insertCalendarBlockSchema = createInsertSchema(calendarBlocks).pick({
  date: true,
  reason: true,
  isBlocked: true,
});

export const insertYoutubeLinkSchema = createInsertSchema(youtubeLinks).pick({
  title: true,
  url: true,
  description: true,
  category: true,
});

// LiveStream schemas
export const insertLiveStreamSettingsSchema = createInsertSchema(liveStreamSettings).pick({
  title: true,
  description: true,
  headerTitle: true,
  headerSubtitle: true,
  mainChannelUrl: true,
  isActive: true,
});

export const insertLiveStreamChannelSchema = createInsertSchema(liveStreamChannels).pick({
  settingsId: true,
  name: true,
  url: true,
  description: true,
  icon: true,
  color: true,
  order: true,
  isActive: true,
});

export const insertLiveStreamScheduleSchema = createInsertSchema(liveStreamSchedules).pick({
  settingsId: true,
  title: true,
  time: true,
  description: true,
  type: true,
  order: true,
});

export const insertLiveStreamDeitySchema = createInsertSchema(liveStreamDeities).pick({
  settingsId: true,
  name: true,
  imagePath: true,
  description: true,
  position: true,
  order: true,
  isActive: true,
});

// Export types
export type AdminUser = typeof adminUsers.$inferSelect;
export type Schedule = typeof templeSchedules.$inferSelect;
export type Program = typeof educationalPrograms.$inferSelect;
export type Activity = typeof socialActivities.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;

// Export types for the new tables
export type UserPreference = typeof userPreferences.$inferSelect;
export type UserOnboarding = typeof userOnboarding.$inferSelect;
export type JourneyTracking = typeof journeyTracking.$inferSelect;
export type PersonalizedContent = typeof personalizedContent.$inferSelect;
export type FeedbackSurvey = typeof feedbackSurveys.$inferSelect;
export type SurveyQuestion = typeof surveyQuestions.$inferSelect;
export type SurveyResponse = typeof surveyResponses.$inferSelect;

// Add new types
export type FitnessProgram = typeof fitnessPrograms.$inferSelect;
export type FitnessPreference = typeof fitnessPreferences.$inferSelect;
export type FitnessRecommendation = typeof fitnessRecommendations.$inferSelect;

//Export new types
export type WellnessMetric = typeof wellnessMetrics.$inferSelect;
export type WellnessGoal = typeof wellnessGoals.$inferSelect;
export type WellnessProgress = typeof wellnessProgress.$inferSelect;

// Export types for the new tables
export type Devotee = typeof devotees.$inferSelect;
export type SevaGroup = typeof sevaGroups.$inferSelect;
export type SevaItem = typeof sevaItems.$inferSelect;
export type SevaBooking = typeof sevaBookings.$inferSelect;
export type Donation = typeof donations.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type GalleryItem = typeof gallery.$inferSelect;
export type Event = typeof events.$inferSelect;
export type Notification = typeof notifications.$inferSelect;
export type CalendarBlock = typeof calendarBlocks.$inferSelect;
export type YoutubeLink = typeof youtubeLinks.$inferSelect;
export type LiveStreamSettings = typeof liveStreamSettings.$inferSelect;
export type LiveStreamChannel = typeof liveStreamChannels.$inferSelect;
export type LiveStreamSchedule = typeof liveStreamSchedules.$inferSelect;
export type LiveStreamDeity = typeof liveStreamDeities.$inferSelect;

// Spiritual activity tracking types
export type SpiritualActivityType = typeof spiritualActivityTypes.$inferSelect;
export type SpiritualActivity = typeof spiritualActivities.$inferSelect;
export type SpiritualActivityLog = typeof spiritualActivityLogs.$inferSelect;
export type SpiritualMilestone = typeof spiritualMilestones.$inferSelect;
export type DevoteeAchievement = typeof devoteeAchievements.$inferSelect;
export type DevoteeLevel = typeof devoteeLevels.$inferSelect;


export type InsertAdmin = z.infer<typeof insertAdminSchema>;
export type InsertSchedule = z.infer<typeof insertScheduleSchema>;
export type InsertProgram = z.infer<typeof insertProgramSchema>;
export type InsertActivity = z.infer<typeof insertActivitySchema>;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type InsertPreference = z.infer<typeof insertPreferencesSchema>;
export type InsertOnboarding = z.infer<typeof insertOnboardingSchema>;
export type InsertJourney = z.infer<typeof insertJourneySchema>;
export type InsertPersonalizedContent = z.infer<typeof insertPersonalizedContentSchema>;
export type InsertSurvey = z.infer<typeof insertSurveySchema>;
export type InsertQuestion = z.infer<typeof insertQuestionSchema>;
export type InsertResponse = z.infer<typeof insertResponseSchema>;
export type InsertFitnessProgram = z.infer<typeof insertFitnessProgramSchema>;
export type InsertFitnessPreference = z.infer<typeof insertFitnessPreferenceSchema>;
export type InsertFitnessRecommendation = z.infer<typeof insertFitnessRecommendationSchema>;
export type InsertWellnessMetric = z.infer<typeof insertWellnessMetricSchema>;
export type InsertWellnessGoal = z.infer<typeof insertWellnessGoalSchema>;
export type InsertWellnessProgress = z.infer<typeof insertWellnessProgressSchema>;

export type InsertDevotee = z.infer<typeof insertDevoteeSchema>;
export type InsertSevaGroup = z.infer<typeof insertSevaGroupSchema>;
export type InsertSevaItem = z.infer<typeof insertSevaItemSchema>;
export type InsertSevaBooking = z.infer<typeof insertSevaBookingSchema>;
export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type InsertGalleryItem = z.infer<typeof insertGallerySchema>;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type InsertCalendarBlock = z.infer<typeof insertCalendarBlockSchema>;
export type InsertYoutubeLink = z.infer<typeof insertYoutubeLinkSchema>;
export type InsertLiveStreamSettings = z.infer<typeof insertLiveStreamSettingsSchema>;
export type InsertLiveStreamChannel = z.infer<typeof insertLiveStreamChannelSchema>;
export type InsertLiveStreamSchedule = z.infer<typeof insertLiveStreamScheduleSchema>;
export type InsertLiveStreamDeity = z.infer<typeof insertLiveStreamDeitySchema>;

// Spiritual activity tracking insert types
export type InsertSpiritualActivityType = z.infer<typeof insertSpiritualActivityTypeSchema>;
export type InsertSpiritualActivity = z.infer<typeof insertSpiritualActivitySchema>;
export type InsertSpiritualActivityLog = z.infer<typeof insertSpiritualActivityLogSchema>;
export type InsertSpiritualMilestone = z.infer<typeof insertSpiritualMilestoneSchema>;
export type InsertDevoteeAchievement = z.infer<typeof insertDevoteeAchievementSchema>;
export type InsertDevoteeLevel = z.infer<typeof insertDevoteeLevelSchema>;

// Hero Images table
export const heroImages = pgTable("hero_images", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 100 }).notNull(),
  description: text("description"),
  imageUrl: varchar("image_url", { length: 255 }).notNull(),
  altText: varchar("alt_text", { length: 100 }),
  page: varchar("page", { length: 50 }).notNull().default("home"),
  position: integer("position").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  // Intelligent cropping fields
  originalImageUrl: varchar("original_image_url", { length: 255 }), // Store original full image
  cropSuggestions: jsonb("crop_suggestions"), // AI-generated crop recommendations
  activeCrop: jsonb("active_crop"), // Currently applied crop area
  imageAnalysis: jsonb("image_analysis"), // Analysis data (focus points, composition, etc.)
  cropHistory: jsonb("crop_history").default([]), // History of applied crops
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Hero image schema
export const insertHeroImageSchema = createInsertSchema(heroImages).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Crop suggestion interface for type safety
export interface CropSuggestion {
  id: string;
  type: 'landscape' | 'portrait' | 'square' | 'focus' | 'artistic';
  confidence: number; // 0-1 confidence score
  cropArea: {
    x: number; // X coordinate as percentage (0-100)
    y: number; // Y coordinate as percentage (0-100)
    width: number; // Width as percentage (0-100)
    height: number; // Height as percentage (0-100)
  };
  reasoning: string; // Why this crop was suggested
  focusPoints?: Array<{ x: number; y: number; strength: number }>; // Detected focus points
}

export interface ImageAnalysis {
  aspectRatio: number;
  dominantColors: string[];
  brightness: number; // 0-1
  contrast: number; // 0-1
  focusPoints: Array<{ x: number; y: number; strength: number; type: string }>;
  compositionType: 'rule-of-thirds' | 'center' | 'diagonal' | 'symmetrical' | 'unknown';
  faces?: Array<{ x: number; y: number; width: number; height: number; confidence: number }>;
  objects?: Array<{ x: number; y: number; width: number; height: number; type: string; confidence: number }>;
}

export interface HeroImage {
  id: number;
  title: string;
  description: string | null;
  imageUrl: string;
  altText: string | null;
  page: string;
  position: number;
  isActive: boolean;
  // Intelligent cropping fields
  originalImageUrl?: string | null;
  cropSuggestions?: CropSuggestion[] | null;
  activeCrop?: CropSuggestion | null;
  imageAnalysis?: ImageAnalysis | null;
  cropHistory?: CropSuggestion[] | null;
  createdAt: string;
  updatedAt: string;
}

export type InsertHeroImage = z.infer<typeof insertHeroImageSchema>;