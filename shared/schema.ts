import { pgTable, text, serial, varchar, timestamp, boolean, jsonb, integer, date, decimal } from "drizzle-orm/pg-core";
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

// New tables for user journey mapping
export const userPreferences = pgTable("user_preferences", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  preferences: jsonb("preferences").notNull(),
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
  devoteeGroup: text("devotee_group").notNull(),
  mobileNumber: varchar("mobile_number", { length: 15 }).notNull(),
  rashi: text("rashi").notNull(),
  nakshatra: text("nakshatra").notNull(),
  gotra: text("gotra").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Seva Groups (Categories)
export const sevaGroups = pgTable("seva_groups", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  images: jsonb("images").notNull(), // Array of image URLs/paths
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
  paymentType: text("payment_type").notNull(),
  transactionId: text("transaction_id"),
  date: date("date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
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

// New schemas for user journey mapping
export const insertPreferencesSchema = createInsertSchema(userPreferences).pick({
  userId: true,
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
  devoteeGroup: true,
  mobileNumber: true,
  rashi: true,
  nakshatra: true,
  gotra: true,
});

export const insertSevaGroupSchema = createInsertSchema(sevaGroups).pick({
  name: true,
  description: true,
  images: true,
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

export const insertNotificationSchema = createInsertSchema(notifications).pick({
  title: true,
  message: true,
  type: true,
  status: true,
  validFrom: true,
  validUntil: true,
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

// Export types
export type AdminUser = typeof adminUsers.$inferSelect;
export type Schedule = typeof templeSchedules.$inferSelect;
export type Program = typeof educationalPrograms.$inferSelect;
export type Activity = typeof socialActivities.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;

// Export types for the new tables
export type UserPreference = typeof userPreferences.$inferSelect;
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


// Add new tables for language learning quizzes
export const languageQuizzes = pgTable("language_quizzes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  language: text("language").notNull(), // kn, te, ta, hi, sa
  difficulty: text("difficulty").notNull(), // beginner, intermediate, advanced
  category: text("category").notNull(), // vocabulary, grammar, pronunciation, etc.
  isDaily: boolean("is_daily").notNull().default(false),
  activeDate: date("active_date"), // For daily challenges
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

export const quizQuestions = pgTable("quiz_questions", {
  id: serial("id").primaryKey(),
  quizId: serial("quiz_id").references(() => languageQuizzes.id),
  question: text("question").notNull(),
  options: jsonb("options").notNull(), // Array of options
  correctAnswer: text("correct_answer").notNull(),
  explanation: text("explanation").notNull(),
  points: integer("points").notNull().default(10),
  order: integer("order").notNull(),
});

export const userQuizProgress = pgTable("user_quiz_progress", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  quizId: serial("quiz_id").references(() => languageQuizzes.id),
  completed: boolean("completed").notNull().default(false),
  score: integer("score").notNull().default(0),
  answers: jsonb("answers"), // User's answers for each question
  startedAt: timestamp("started_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const dailyStreaks = pgTable("daily_streaks", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  lastCompletedDate: date("last_completed_date"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Add insert schemas for the new tables
export const insertLanguageQuizSchema = createInsertSchema(languageQuizzes).pick({
  title: true,
  description: true,
  language: true,
  difficulty: true,
  category: true,
  isDaily: true,
  activeDate: true,
});

export const insertQuizQuestionSchema = createInsertSchema(quizQuestions).pick({
  quizId: true,
  question: true,
  options: true,
  correctAnswer: true,
  explanation: true,
  points: true,
  order: true,
});

export const insertUserQuizProgressSchema = createInsertSchema(userQuizProgress).pick({
  userId: true,
  quizId: true,
  completed: true,
  score: true,
  answers: true,
});

export const insertDailyStreakSchema = createInsertSchema(dailyStreaks).pick({
  userId: true,
  currentStreak: true,
  longestStreak: true,
  lastCompletedDate: true,
});

// Export types for the new tables
export type LanguageQuiz = typeof languageQuizzes.$inferSelect;
export type QuizQuestion = typeof quizQuestions.$inferSelect;
export type UserQuizProgress = typeof userQuizProgress.$inferSelect;
export type DailyStreak = typeof dailyStreaks.$inferSelect;

export type InsertLanguageQuiz = z.infer<typeof insertLanguageQuizSchema>;
export type InsertQuizQuestion = z.infer<typeof insertQuizQuestionSchema>;
export type InsertUserQuizProgress = z.infer<typeof insertUserQuizProgressSchema>;
export type InsertDailyStreak = z.infer<typeof insertDailyStreakSchema>;

export type InsertAdmin = z.infer<typeof insertAdminSchema>;
export type InsertSchedule = z.infer<typeof insertScheduleSchema>;
export type InsertProgram = z.infer<typeof insertProgramSchema>;
export type InsertActivity = z.infer<typeof insertActivitySchema>;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type InsertPreference = z.infer<typeof insertPreferencesSchema>;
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