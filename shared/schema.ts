import { pgTable, text, serial, varchar, timestamp, boolean, jsonb, integer, date, decimal, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

// Type for JSON
export type Json = Record<string, any> | any[];

// Replit Auth Sessions table (required for Replit Auth integration)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Replit Auth Users table (for social login profiles)
export const replitAuthUsers = pgTable("replit_auth_users", {
  id: varchar("id").primaryKey(), // Replit user ID (sub claim)
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  linkedUserId: integer("linked_user_id"), // Link to existing users table
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Types for Replit Auth
export type ReplitAuthUser = typeof replitAuthUsers.$inferSelect;
export type UpsertReplitAuthUser = typeof replitAuthUsers.$inferInsert;

// Direct OAuth Users table (for Google, Facebook, Twitter/X authentication)
export const oauthUsers = pgTable("oauth_users", {
  id: varchar("id").primaryKey(), // UUID
  provider: varchar("provider", { length: 20 }).notNull(), // 'google', 'facebook', 'twitter'
  providerId: varchar("provider_id").notNull(), // Provider's user ID
  email: varchar("email"),
  name: varchar("name"),
  profileImageUrl: varchar("profile_image_url"),
  linkedUserId: integer("linked_user_id"), // Link to existing users table
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Types for OAuth
export type OAuthUser = typeof oauthUsers.$inferSelect;
export type UpsertOAuthUser = typeof oauthUsers.$inferInsert;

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

// User Authentication for Seva App (separate from admin)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).unique(),
  password: varchar("password", { length: 255 }),
  name: text("name").notNull(),
  mobileNumber: varchar("mobile_number", { length: 15 }).unique(),
  isEmailVerified: boolean("is_email_verified").default(false),
  isMobileVerified: boolean("is_mobile_verified").default(false),
  isActive: boolean("is_active").default(true),
  lastLogin: timestamp("last_login"),
  resetToken: varchar("reset_token", { length: 255 }),
  resetTokenExpiry: timestamp("reset_token_expiry"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// OTP verification table
export const otpVerification = pgTable("otp_verification", {
  id: serial("id").primaryKey(),
  identifier: varchar("identifier", { length: 255 }).notNull(), // email or phone
  otp: varchar("otp", { length: 6 }).notNull(),
  type: varchar("type", { length: 20 }).notNull(), // 'login', 'register', 'reset'
  attempts: integer("attempts").default(0),
  isUsed: boolean("is_used").default(false),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// User schemas for seva app
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
  name: true,
  mobileNumber: true,
}).extend({
  email: z.string().email("Please enter a valid email address").optional(),
  password: z.string().min(6, "Password must be at least 6 characters").optional(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  mobileNumber: z.string().regex(/^[+]?[0-9]{10,15}$/, "Please enter a valid mobile number").optional(),
}).refine((data) => data.email || data.mobileNumber, {
  message: "Either email or mobile number is required",
  path: ["email"],
});

// Flexible login schema
export const userLoginSchema = z.object({
  identifier: z.string().min(1, "Email or mobile number is required"),
  password: z.string().optional(),
  loginMethod: z.enum(["password", "otp"]).default("password"),
}).refine((data) => {
  if (data.loginMethod === "password" && !data.password) {
    return false;
  }
  return true;
}, {
  message: "Password is required for password login",
  path: ["password"],
});

// OTP schemas
export const otpRequestSchema = z.object({
  identifier: z.string().min(1, "Email or mobile number is required"),
  type: z.enum(["login", "register", "reset"]).default("login"),
});

export const otpVerifySchema = z.object({
  identifier: z.string().min(1, "Email or mobile number is required"),
  otp: z.string().length(6, "OTP must be 6 digits"),
  type: z.enum(["login", "register", "reset"]).default("login"),
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UserLogin = z.infer<typeof userLoginSchema>;
export type OtpVerification = typeof otpVerification.$inferSelect;
export type InsertOtpVerification = typeof otpVerification.$inferInsert;
export type OtpRequest = z.infer<typeof otpRequestSchema>;
export type OtpVerify = z.infer<typeof otpVerifySchema>;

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

// Welcome Screen Management
export const welcomeScreenSettings = pgTable("welcome_screen_settings", {
  id: serial("id").primaryKey(),
  isEnabled: boolean("is_enabled").default(true).notNull(),
  animationDuration: integer("animation_duration").default(5000).notNull(), // milliseconds
  quoteRotationSpeed: integer("quote_rotation_speed").default(5000).notNull(), // milliseconds
  showParticles: boolean("show_particles").default(true).notNull(),
  showFloatingIcons: boolean("show_floating_icons").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

export const welcomeScreenQuotes = pgTable("welcome_screen_quotes", {
  id: serial("id").primaryKey(),
  englishText: text("english_text").notNull(),
  sanskritText: text("sanskrit_text").notNull(),
  author: text("author").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  displayOrder: integer("display_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

// Schema for welcome screen settings
export const insertWelcomeSettingsSchema = createInsertSchema(welcomeScreenSettings).pick({
  isEnabled: true,
  animationDuration: true,
  quoteRotationSpeed: true,
  showParticles: true,
  showFloatingIcons: true,
});

export const insertWelcomeQuoteSchema = createInsertSchema(welcomeScreenQuotes).pick({
  englishText: true,
  sanskritText: true,
  author: true,
  isActive: true,
  displayOrder: true,
});

export type WelcomeScreenSettings = typeof welcomeScreenSettings.$inferSelect;
export type WelcomeScreenQuote = typeof welcomeScreenQuotes.$inferSelect;
export type InsertWelcomeSettings = z.infer<typeof insertWelcomeSettingsSchema>;
export type InsertWelcomeQuote = z.infer<typeof insertWelcomeQuoteSchema>;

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



// Temple Devotees/Users
export const devotees = pgTable("devotees", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }), // Link to OAuth users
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

// Seva Types (Administrative Management)
export const sevaTypes = pgTable("seva_types", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(), // special_occasion, vedic_chanting, annadana
  price: decimal("price", { precision: 10, scale: 2 }).default("0"),
  duration: text("duration").default(""),
  requirements: text("requirements"),
  benefits: text("benefits"),
  status: text("status").default("available"), // available, quota_full, quota_not_released, filling_fast, not_available
  availableSlots: integer("available_slots").default(0),
  totalSlots: integer("total_slots").default(0),
  imageUrl: text("image_url"), // Image for the seva type
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdBy: serial("created_by").references(() => adminUsers.id),
});

// Seva Items
export const sevaItems = pgTable("seva_items", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  groupId: serial("group_id").references(() => sevaGroups.id),
  sevaTypeId: integer("seva_type_id").references(() => sevaTypes.id),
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
  devoteeId: integer("devotee_id").references(() => devotees.id),
  sevaItemId: integer("seva_item_id").references(() => sevaItems.id),
  bookingDate: date("booking_date").notNull(),
  sevaDate: date("seva_date").notNull(),
  sevaTime: text("seva_time").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  paymentType: text("payment_type").notNull(), // CC Avenue/CASH
  transactionId: text("transaction_id"), // Transaction ID or Cheque No
  status: text("status").notNull().default('pending'), // pending, confirmed, completed, cancelled
  // Additional fields for direct booking without devotee registration
  sevaKarthaName: text("seva_kartha_name"), // Name of person performing seva
  gotra: text("gotra"), // Gotra
  rashi: text("rashi"), // Rashi (zodiac sign)
  nakshatra: text("nakshatra"), // Nakshatra (birth star)
  whatsappNumber: varchar("whatsapp_number", { length: 15 }), // WhatsApp contact
  userId: text("user_id"), // OAuth user ID for bookings made by logged-in users
  // Support for multiple seva items in one booking
  sevaItems: jsonb("seva_items"), // Array of seva item details [{sevaItemId, groupId, amount, sevaTime}]
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }), // Total amount for multi-seva bookings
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

// Videos
export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  videoUrl: text("video_url").notNull(), // YouTube URL or local video file path
  thumbnailUrl: text("thumbnail_url"), // Optional thumbnail image
  category: text("category").notNull(),
  duration: text("duration"), // Video duration in format like "5:30"
  videoType: text("video_type").notNull().default("youtube"), // youtube, local, vimeo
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

// Badge System for Spiritual Milestones
export const badgeTypes = pgTable("badge_types", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // "spiritual", "devotion", "learning", "service", "achievement"
  icon: text("icon").notNull(), // Lucide icon name or custom SVG
  color: text("color").notNull(), // Color scheme for the badge
  rarity: text("rarity").notNull().default("common"), // "common", "rare", "epic", "legendary"
  animationType: text("animation_type").notNull().default("glow"), // "glow", "pulse", "float", "sparkle"
  conditions: jsonb("conditions").notNull(), // JSON defining how to earn this badge
  pointsValue: integer("points_value").notNull().default(0),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const devoteeBadges = pgTable("devotee_badges", {
  id: serial("id").primaryKey(),
  devoteeId: serial("devotee_id").references(() => devotees.id),
  badgeTypeId: serial("badge_type_id").references(() => badgeTypes.id),
  earnedDate: timestamp("earned_date").defaultNow(),
  progress: integer("progress").default(0), // For badges that require progression
  maxProgress: integer("max_progress").default(100),
  isVisible: boolean("is_visible").default(true).notNull(),
  specialNotes: text("special_notes"), // For special achievements
  relatedActivityId: integer("related_activity_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const badgeProgress = pgTable("badge_progress", {
  id: serial("id").primaryKey(),
  devoteeId: serial("devotee_id").references(() => devotees.id),
  badgeTypeId: serial("badge_type_id").references(() => badgeTypes.id),
  currentProgress: integer("current_progress").default(0),
  targetProgress: integer("target_progress").notNull(),
  lastUpdated: timestamp("last_updated").defaultNow(),
  milestoneReached: jsonb("milestone_reached").default([]), // Array of milestone percentages reached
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

// Spiritual Mood Music System Tables
export const spiritualMoods = pgTable("spiritual_moods", {
  id: varchar("id", { length: 50 }).primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  color: varchar("color", { length: 7 }).notNull(),
  icon: varchar("icon", { length: 50 }).notNull(),
  purpose: text("purpose").notNull(),
  benefits: jsonb("benefits").notNull(), // array of strings
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const moodMusic = pgTable("mood_music", {
  id: varchar("id", { length: 100 }).primaryKey(),
  moodId: varchar("mood_id", { length: 50 }).references(() => spiritualMoods.id).notNull(),
  title: text("title").notNull(),
  artist: text("artist").notNull(),
  duration: varchar("duration", { length: 20 }).notNull(),
  url: text("url").notNull(),
  volume: decimal("volume", { precision: 3, scale: 2 }).default("0.50").notNull(),
  description: text("description"),
  culturalContext: jsonb("cultural_context").notNull(),
  tags: jsonb("tags").notNull(), // array of strings
  isActive: boolean("is_active").default(true).notNull(),
  playCount: integer("play_count").default(0).notNull(),
  lastPlayed: timestamp("last_played"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const userMusicPreferences = pgTable("user_music_preferences", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 100 }).notNull(),
  preferredMoods: jsonb("preferred_moods").notNull(), // array of mood IDs
  autoPlay: boolean("auto_play").default(false).notNull(),
  defaultVolume: decimal("default_volume", { precision: 3, scale: 2 }).default("0.50").notNull(),
  fadeTransitions: boolean("fade_transitions").default(true).notNull(),
  crossfadeDuration: integer("crossfade_duration").default(3).notNull(), // seconds
  skipIntro: boolean("skip_intro").default(false).notNull(),
  rememberedPositions: jsonb("remembered_positions"), // trackId -> position in seconds
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const musicPlayHistory = pgTable("music_play_history", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 100 }),
  trackId: varchar("track_id", { length: 100 }).references(() => moodMusic.id).notNull(),
  moodId: varchar("mood_id", { length: 50 }).references(() => spiritualMoods.id).notNull(),
  playedAt: timestamp("played_at").defaultNow(),
  duration: integer("duration"), // seconds played
  completed: boolean("completed").default(false).notNull(),
  source: varchar("source", { length: 50 }).default("user").notNull(), // user, auto, recommendation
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



// Add insert schemas for new tables
export const insertDevoteeSchema = createInsertSchema(devotees).pick({
  userId: true,
  name: true,
  email: true,
  dateOfBirth: true,
  gender: true,
  devoteeGroup: true,
  address: true,
  city: true,
  state: true,
  country: true,
  pincode: true,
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
  sevaTypeId: true,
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
  sevaKarthaName: true,
  gotra: true,
  rashi: true,
  nakshatra: true,
  whatsappNumber: true,
  sevaItems: true,
  totalAmount: true,
}).extend({
  sevaKarthaName: z.string().min(2, "Name must be at least 2 characters").optional(),
  whatsappNumber: z.string().regex(/^[+]?[0-9]{10,15}$/, "Please enter a valid WhatsApp number").optional(),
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

// Badge system insert schemas
export const insertBadgeTypeSchema = createInsertSchema(badgeTypes).pick({
  name: true,
  description: true,
  category: true,
  icon: true,
  color: true,
  rarity: true,
  animationType: true,
  conditions: true,
  pointsValue: true,
  isActive: true,
});

export const insertDevoteeBadgeSchema = createInsertSchema(devoteeBadges).pick({
  devoteeId: true,
  badgeTypeId: true,
  progress: true,
  maxProgress: true,
  isVisible: true,
  specialNotes: true,
  relatedActivityId: true,
});

export const insertBadgeProgressSchema = createInsertSchema(badgeProgress).pick({
  devoteeId: true,
  badgeTypeId: true,
  currentProgress: true,
  targetProgress: true,
  milestoneReached: true,
});

export const insertGallerySchema = createInsertSchema(gallery).pick({
  title: true,
  description: true,
  imageUrl: true,
  category: true,
});

export const insertVideoSchema = createInsertSchema(videos).pick({
  title: true,
  description: true,
  videoUrl: true,
  thumbnailUrl: true,
  category: true,
  duration: true,
  videoType: true,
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

// Mood Music schemas
export const insertSpiritualMoodSchema = createInsertSchema(spiritualMoods).pick({
  id: true,
  name: true,
  description: true,
  color: true,
  icon: true,
  purpose: true,
  benefits: true,
  isActive: true,
  order: true,
});

export const insertMoodMusicSchema = createInsertSchema(moodMusic).pick({
  id: true,
  moodId: true,
  title: true,
  artist: true,
  duration: true,
  url: true,
  volume: true,
  description: true,
  culturalContext: true,
  tags: true,
  isActive: true,
});

export const insertUserMusicPreferencesSchema = createInsertSchema(userMusicPreferences).pick({
  userId: true,
  preferredMoods: true,
  autoPlay: true,
  defaultVolume: true,
  fadeTransitions: true,
  crossfadeDuration: true,
  skipIntro: true,
  rememberedPositions: true,
});

export const insertMusicPlayHistorySchema = createInsertSchema(musicPlayHistory).pick({
  userId: true,
  trackId: true,
  moodId: true,
  duration: true,
  completed: true,
  source: true,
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



// Export types for the new tables
export type Devotee = typeof devotees.$inferSelect;
export type SevaGroup = typeof sevaGroups.$inferSelect;
export type SevaItem = typeof sevaItems.$inferSelect;
export type SevaBooking = typeof sevaBookings.$inferSelect;
export type Donation = typeof donations.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type GalleryItem = typeof gallery.$inferSelect;
export type VideoItem = typeof videos.$inferSelect;
export type Event = typeof events.$inferSelect;
export type Notification = typeof notifications.$inferSelect;
export type CalendarBlock = typeof calendarBlocks.$inferSelect;
export type YoutubeLink = typeof youtubeLinks.$inferSelect;
export type LiveStreamSettings = typeof liveStreamSettings.$inferSelect;
export type LiveStreamChannel = typeof liveStreamChannels.$inferSelect;
export type LiveStreamSchedule = typeof liveStreamSchedules.$inferSelect;
export type LiveStreamDeity = typeof liveStreamDeities.$inferSelect;

// Mood Music Types
export type SpiritualMoodDb = typeof spiritualMoods.$inferSelect;
export type MoodMusicDb = typeof moodMusic.$inferSelect;
export type UserMusicPreferencesDb = typeof userMusicPreferences.$inferSelect;
export type MusicPlayHistoryDb = typeof musicPlayHistory.$inferSelect;

// Spiritual activity tracking types
export type SpiritualActivityType = typeof spiritualActivityTypes.$inferSelect;
export type SpiritualActivity = typeof spiritualActivities.$inferSelect;
export type SpiritualActivityLog = typeof spiritualActivityLogs.$inferSelect;
export type SpiritualMilestone = typeof spiritualMilestones.$inferSelect;
export type DevoteeAchievement = typeof devoteeAchievements.$inferSelect;
export type DevoteeLevel = typeof devoteeLevels.$inferSelect;
export type BadgeType = typeof badgeTypes.$inferSelect;
export type DevoteeBadge = typeof devoteeBadges.$inferSelect;
export type BadgeProgress = typeof badgeProgress.$inferSelect;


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


export type InsertDevotee = z.infer<typeof insertDevoteeSchema>;
export type InsertSevaGroup = z.infer<typeof insertSevaGroupSchema>;
export type InsertSevaItem = z.infer<typeof insertSevaItemSchema>;
export type InsertSevaBooking = z.infer<typeof insertSevaBookingSchema>;
export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type InsertGalleryItem = z.infer<typeof insertGallerySchema>;
export type InsertVideoItem = z.infer<typeof insertVideoSchema>;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type InsertCalendarBlock = z.infer<typeof insertCalendarBlockSchema>;
export type InsertYoutubeLink = z.infer<typeof insertYoutubeLinkSchema>;
export type InsertLiveStreamSettings = z.infer<typeof insertLiveStreamSettingsSchema>;
export type InsertLiveStreamChannel = z.infer<typeof insertLiveStreamChannelSchema>;
export type InsertLiveStreamSchedule = z.infer<typeof insertLiveStreamScheduleSchema>;
export type InsertLiveStreamDeity = z.infer<typeof insertLiveStreamDeitySchema>;

// Mood Music insert types
export type InsertSpiritualMood = z.infer<typeof insertSpiritualMoodSchema>;
export type InsertMoodMusic = z.infer<typeof insertMoodMusicSchema>;
export type InsertUserMusicPreferences = z.infer<typeof insertUserMusicPreferencesSchema>;
export type InsertMusicPlayHistory = z.infer<typeof insertMusicPlayHistorySchema>;

// Spiritual activity tracking insert types
export type InsertSpiritualActivityType = z.infer<typeof insertSpiritualActivityTypeSchema>;
export type InsertSpiritualActivity = z.infer<typeof insertSpiritualActivitySchema>;
export type InsertSpiritualActivityLog = z.infer<typeof insertSpiritualActivityLogSchema>;
export type InsertSpiritualMilestone = z.infer<typeof insertSpiritualMilestoneSchema>;
export type InsertDevoteeAchievement = z.infer<typeof insertDevoteeAchievementSchema>;
export type InsertDevoteeLevel = z.infer<typeof insertDevoteeLevelSchema>;
export type InsertBadgeType = z.infer<typeof insertBadgeTypeSchema>;
export type InsertDevoteeBadge = z.infer<typeof insertDevoteeBadgeSchema>;
export type InsertBadgeProgress = z.infer<typeof insertBadgeProgressSchema>;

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

// Hero Scrolling Ticker Messages table
export const heroTickerMessages = pgTable("hero_ticker_messages", {
  id: serial("id").primaryKey(),
  message: text("message").notNull(),
  page: varchar("page", { length: 50 }).notNull().default("home"),
  backgroundColor: varchar("background_color", { length: 20 }).default("bg-orange-600"),
  textColor: varchar("text_color", { length: 20 }).default("text-white"),
  speed: integer("speed").default(50), // pixels per second
  position: integer("position").notNull().default(0), // display order
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Hero ticker message schema
export const insertHeroTickerMessageSchema = createInsertSchema(heroTickerMessages).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export interface HeroTickerMessage {
  id: number;
  message: string;
  page: string;
  backgroundColor: string;
  textColor: string;
  speed: number;
  position: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type InsertHeroTickerMessage = z.infer<typeof insertHeroTickerMessageSchema>;

// Seva Types schemas
export const insertSevaTypeSchema = createInsertSchema(sevaTypes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  createdBy: true,
}).extend({
  price: z.number().optional().default(0),
  duration: z.string().optional().default(""),
  status: z.string().optional().default("available"),
  requirements: z.string().optional(),
  benefits: z.string().optional(),
  availableSlots: z.number().optional().default(0),
  totalSlots: z.number().optional().default(0),
});

export type SevaType = typeof sevaTypes.$inferSelect;
export type InsertSevaType = z.infer<typeof insertSevaTypeSchema>;

// Constants for Daily Pooja Booking Dropdowns
export const GOTRAS = [
  "Kashyapa", "Bharadwaja", "Vishwamitra", "Jamadagni", "Gautama",
  "Atri", "Vasishtha", "Angirasa", "Agastya", "Kaundinya",
  "Kaushika", "Shandilya", "Mudgala", "Harita", "Vatsya",
  "Parasara", "Gargya", "Katyayana", "Vatsa", "Mandavya",
  "Other"
] as const;

export const RASHIS = [
  "Mesha (Aries)", "Vrishabha (Taurus)", "Mithuna (Gemini)",
  "Karka (Cancer)", "Simha (Leo)", "Kanya (Virgo)",
  "Tula (Libra)", "Vrishchika (Scorpio)", "Dhanu (Sagittarius)",
  "Makara (Capricorn)", "Kumbha (Aquarius)", "Meena (Pisces)"
] as const;

export const NAKSHATRAS = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashirsha",
  "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha",
  "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati",
  "Vishakha", "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha",
  "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
  "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
] as const;

// Mapping of Rashi (Zodiac Signs) to their corresponding Nakshatras
export const RASHI_NAKSHATRA_MAP: Record<string, readonly string[]> = {
  "Mesha (Aries)": ["Ashwini", "Bharani", "Krittika"],
  "Vrishabha (Taurus)": ["Krittika", "Rohini", "Mrigashirsha"],
  "Mithuna (Gemini)": ["Mrigashirsha", "Ardra", "Punarvasu"],
  "Karka (Cancer)": ["Punarvasu", "Pushya", "Ashlesha"],
  "Simha (Leo)": ["Magha", "Purva Phalguni", "Uttara Phalguni"],
  "Kanya (Virgo)": ["Uttara Phalguni", "Hasta", "Chitra"],
  "Tula (Libra)": ["Chitra", "Swati", "Vishakha"],
  "Vrishchika (Scorpio)": ["Vishakha", "Anuradha", "Jyeshtha"],
  "Dhanu (Sagittarius)": ["Mula", "Purva Ashadha", "Uttara Ashadha"],
  "Makara (Capricorn)": ["Uttara Ashadha", "Shravana", "Dhanishta"],
  "Kumbha (Aquarius)": ["Dhanishta", "Shatabhisha", "Purva Bhadrapada"],
  "Meena (Pisces)": ["Purva Bhadrapada", "Uttara Bhadrapada", "Revati"],
} as const;

// Reverse mapping: Nakshatra to Rashi(s) - Some Nakshatras span 2 Rashis
export const NAKSHATRA_RASHI_MAP: Record<string, readonly string[]> = {
  "Ashwini": ["Mesha (Aries)"],
  "Bharani": ["Mesha (Aries)"],
  "Krittika": ["Mesha (Aries)", "Vrishabha (Taurus)"],
  "Rohini": ["Vrishabha (Taurus)"],
  "Mrigashirsha": ["Vrishabha (Taurus)", "Mithuna (Gemini)"],
  "Ardra": ["Mithuna (Gemini)"],
  "Punarvasu": ["Mithuna (Gemini)", "Karka (Cancer)"],
  "Pushya": ["Karka (Cancer)"],
  "Ashlesha": ["Karka (Cancer)"],
  "Magha": ["Simha (Leo)"],
  "Purva Phalguni": ["Simha (Leo)"],
  "Uttara Phalguni": ["Simha (Leo)", "Kanya (Virgo)"],
  "Hasta": ["Kanya (Virgo)"],
  "Chitra": ["Kanya (Virgo)", "Tula (Libra)"],
  "Swati": ["Tula (Libra)"],
  "Vishakha": ["Tula (Libra)", "Vrishchika (Scorpio)"],
  "Anuradha": ["Vrishchika (Scorpio)"],
  "Jyeshtha": ["Vrishchika (Scorpio)"],
  "Mula": ["Dhanu (Sagittarius)"],
  "Purva Ashadha": ["Dhanu (Sagittarius)"],
  "Uttara Ashadha": ["Dhanu (Sagittarius)", "Makara (Capricorn)"],
  "Shravana": ["Makara (Capricorn)"],
  "Dhanishta": ["Makara (Capricorn)", "Kumbha (Aquarius)"],
  "Shatabhisha": ["Kumbha (Aquarius)"],
  "Purva Bhadrapada": ["Kumbha (Aquarius)", "Meena (Pisces)"],
  "Uttara Bhadrapada": ["Meena (Pisces)"],
  "Revati": ["Meena (Pisces)"],
} as const;