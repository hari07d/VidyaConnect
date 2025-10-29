import * as bcrypt from "bcryptjs";
import { db } from "./db";
import { eq, sql, desc, asc, and, or, like, ilike } from "drizzle-orm";
import { 
  heroImages,
  heroTickerMessages, 
  adminUsers, 
  users,
  replitAuthUsers,
  oauthUsers,
  sessions,
  sevaGroups,
  sevaTypes, 
  sevaItems, 
  sevaBookings, 
  gallery, 
  videos, 
  devotees, 
  devoteeAchievements, 
  devoteeLevels,
  templeSchedules,
  educationalPrograms,
  socialActivities,
  contactMessages,
  notifications,
  events,
  donations,
  projects,
  calendarBlocks,
  youtubeLinks,
  userPreferences,
  userOnboarding,
  journeyTracking,
  personalizedContent,
  feedbackSurveys,
  surveyQuestions,
  surveyResponses,
  fitnessPrograms,
  fitnessPreferences,
  fitnessRecommendations,
  spiritualActivityTypes,
  spiritualActivities,
  spiritualActivityLogs,
  spiritualMilestones,
  liveStreamSettings,
  liveStreamChannels,
  liveStreamSchedules,
  liveStreamDeities,
  badgeTypes,
  devoteeBadges,
  badgeProgress,
  otpVerification
} from "@shared/schema";
import * as fs from "fs";
import * as path from "path";
import {
  type AdminUser,
  type Schedule,
  type Program,
  type Activity,
  type ContactMessage,
  type UserPreference,
  type UserOnboarding,
  type JourneyTracking,
  type PersonalizedContent,
  type SevaItem,
  type SevaBooking,
  type Donation,
  type Project,
  type GalleryItem,
  type VideoItem,
  type Event,
  type Notification,
  type CalendarBlock,
  type HeroImage,
  type InsertHeroImage,
  type HeroTickerMessage,
  type InsertHeroTickerMessage,
  type CropSuggestion,
  type ImageAnalysis,
  type YoutubeLink,
  type InsertAdmin,
  type InsertSchedule,
  type InsertProgram,
  type InsertActivity,
  type InsertContact,
  type InsertSurvey,
  type InsertQuestion,
  type InsertResponse,
  type FitnessProgram,
  type LiveStreamSettings,
  type LiveStreamChannel,
  type LiveStreamSchedule,
  type LiveStreamDeity,
  type InsertLiveStreamSettings,
  type InsertLiveStreamChannel,
  type InsertLiveStreamSchedule,
  type InsertLiveStreamDeity,
  type FitnessPreference,
  type FitnessRecommendation,
  type InsertFitnessProgram,
  type InsertFitnessPreference,
  type InsertFitnessRecommendation,
  type WelcomeScreenSettings,
  type WelcomeScreenQuote,
  type InsertWelcomeSettings,
  type InsertWelcomeQuote,
  type User,
  type InsertUser,
  type UserLogin,
  type SevaGroup,
  type InsertSevaGroup,
  type SevaType,
  type InsertSevaType,
  type InsertSevaItem,
  type InsertSevaBooking,
  type InsertDonation,
  type InsertProject,
  type InsertGalleryItem,
  type InsertVideoItem,
  type InsertEvent,
  type InsertNotification,
  type InsertCalendarBlock,
  type InsertYoutubeLink,
  type InsertOnboarding,
  type FeedbackSurvey,
  type SurveyQuestion,
  type SurveyResponse,
  type SpiritualActivityType,
  type SpiritualActivity,
  type SpiritualActivityLog,
  type SpiritualMilestone,
  type Devotee,
  type DevoteeAchievement,
  type DevoteeLevel,
  type InsertDevotee,
  type InsertDevoteeAchievement,
  type InsertDevoteeLevel,
  type InsertSpiritualActivityType,
  type InsertSpiritualActivity,
  type InsertSpiritualActivityLog,
  type InsertSpiritualMilestone,
  type BadgeType,
  type DevoteeBadge,
  type BadgeProgress,
  type InsertBadgeType,
  type InsertDevoteeBadge,
  type InsertBadgeProgress,
  type ReplitAuthUser,
  type UpsertReplitAuthUser,
  type OAuthUser,
  type UpsertOAuthUser,
} from "@shared/schema";

// IStorage interface remains the same - I'll get it from the original file
export interface IStorage {
  // Admin user management
  createAdmin(admin: InsertAdmin): Promise<AdminUser>;
  getAdminByUsername(username: string): Promise<AdminUser | null>;
  getAdminById(id: number): Promise<AdminUser | null>;
  verifyAdmin(username: string, password: string): Promise<AdminUser | null>;
  getAllAdminUsers(): Promise<AdminUser[]>;
  deleteAdminUser(id: number): Promise<void>;

  // User Authentication for Seva App (separate from admin)
  createUser(user: InsertUser): Promise<User>;
  getUserByEmail(email: string): Promise<User | null>;
  getUserByPhone(phone: string): Promise<User | null>;
  getUserByIdentifier(identifier: string): Promise<User | null>;
  getUserById(id: number): Promise<User | null>;
  verifyUser(email: string, password: string): Promise<User | null>;
  verifyUserByIdentifier(identifier: string, password?: string): Promise<User | null>;
  updateUserLastLogin(id: number): Promise<void>;
  getAllUsers(): Promise<User[]>;
  updateUser(id: number, updates: Partial<User>): Promise<User>;
  deleteUser(id: number): Promise<void>;

  // Password Reset Methods
  setUserResetToken(userId: number, token: string, expiry: Date): Promise<void>;
  getUserByResetToken(token: string): Promise<any | null>;
  updateUserPassword(userId: number, hashedPassword: string): Promise<void>;
  clearUserResetToken(userId: number): Promise<void>;

  // Replit Auth User Management (for social login integration)
  getReplitAuthUser(id: string): Promise<ReplitAuthUser | undefined>;
  upsertReplitAuthUser(user: UpsertReplitAuthUser): Promise<ReplitAuthUser>;
  linkReplitAuthToUser(replitAuthId: string, userId: number): Promise<void>;

  // Direct OAuth User Management (for Google, Facebook, Twitter/X)
  getOAuthUser(id: string): Promise<OAuthUser | undefined>;
  getOAuthUserByProviderId(provider: string, providerId: string): Promise<OAuthUser | undefined>;
  upsertOAuthUser(user: UpsertOAuthUser): Promise<OAuthUser>;
  linkOAuthToUser(oauthUserId: string, userId: number): Promise<void>;

  // Staff Management
  createStaffUser(staff: {
    username: string;
    password: string;
    role: string;
    department: string;
    name: string;
    email: string;
  }): Promise<any>;
  getStaffUserById(id: number): Promise<any | null>;
  getStaffUserByUsername(username: string): Promise<any | null>;
  getAllStaffUsers(): Promise<any[]>;
  updateStaffUser(id: number, data: Partial<any>): Promise<any>;
  deleteStaffUser(id: number): Promise<void>;

  // Content management
  getAllSchedules(): Promise<Schedule[]>;
  createSchedule(schedule: InsertSchedule, adminId: number): Promise<Schedule>;
  updateSchedule(id: number, schedule: InsertSchedule): Promise<Schedule>;
  deleteSchedule(id: number): Promise<void>;

  getAllPrograms(): Promise<Program[]>;
  createProgram(program: InsertProgram, adminId: number): Promise<Program>;
  updateProgram(id: number, program: InsertProgram): Promise<Program>;
  deleteProgram(id: number): Promise<void>;

  getAllActivities(): Promise<Activity[]>;
  createActivity(activity: InsertActivity, adminId: number): Promise<Activity>;
  updateActivity(id: number, activity: InsertActivity): Promise<Activity>;
  deleteActivity(id: number): Promise<void>;

  // Contact form
  createContactMessage(message: InsertContact): Promise<ContactMessage>;

  // User Journey Management
  getUserPreferences(userId: string): Promise<UserPreference | null>;
  updateUserPreferences(userId: string, preferences: any): Promise<UserPreference>;
  getPersonalizedContent(userId: string): Promise<PersonalizedContent[]>;
  trackUserJourney(userId: string, type: string, data: any): Promise<void>;

  // User Onboarding Management
  getUserOnboarding(userId: string): Promise<UserOnboarding | null>;
  createUserOnboarding(userId: string, data: InsertOnboarding): Promise<UserOnboarding>;
  updateUserOnboarding(userId: string, data: Partial<InsertOnboarding>): Promise<UserOnboarding>;
  completeUserOnboarding(userId: string): Promise<UserOnboarding>;

  // Feedback Survey Methods
  createSurvey(survey: InsertSurvey, adminId: number): Promise<FeedbackSurvey>;
  getSurvey(id: number): Promise<FeedbackSurvey | null>;
  getActiveSurveys(): Promise<FeedbackSurvey[]>;
  getSurveyQuestions(surveyId: number): Promise<SurveyQuestion[]>;
  createSurveyQuestion(question: InsertQuestion): Promise<SurveyQuestion>;
  submitSurveyResponse(response: InsertResponse): Promise<SurveyResponse>;
  getSurveyResponses(surveyId: number): Promise<SurveyResponse[]>;

  // Fitness Program Management
  getAllFitnessPrograms(): Promise<FitnessProgram[]>;
  getFitnessProgram(id: number): Promise<FitnessProgram | null>;
  createFitnessProgram(program: InsertFitnessProgram, adminId: number): Promise<FitnessProgram>;
  updateFitnessProgram(id: number, program: InsertFitnessProgram): Promise<FitnessProgram>;
  deleteFitnessProgram(id: number): Promise<void>;

  // Fitness Preferences
  getFitnessPreferences(userId: string): Promise<FitnessPreference | null>;
  updateFitnessPreferences(userId: string, preferences: InsertFitnessPreference): Promise<FitnessPreference>;

  // Fitness Recommendations
  getFitnessRecommendations(userId: string): Promise<FitnessRecommendation[]>;
  generateFitnessRecommendations(userId: string): Promise<FitnessRecommendation[]>;


  // Seva Groups Management
  getAllSevaGroups(): Promise<SevaGroup[]>;
  getSevaGroupById(id: number): Promise<SevaGroup | null>;
  createSevaGroup(group: InsertSevaGroup, adminId: number): Promise<SevaGroup>;
  updateSevaGroup(id: number, group: InsertSevaGroup): Promise<SevaGroup>;
  deleteSevaGroup(id: number): Promise<void>;
  toggleSevaGroupEnabled(id: number, isEnabled: boolean): Promise<SevaGroup>;

  // Seva Types Management
  createSevaType(sevaType: InsertSevaType, adminId: number): Promise<SevaType>;
  getSevaTypeById(id: number): Promise<SevaType | null>;
  getAllSevaTypes(): Promise<SevaType[]>;
  updateSevaType(id: number, sevaType: Partial<InsertSevaType>): Promise<SevaType>;
  deleteSevaType(id: number): Promise<void>;
  toggleSevaTypeActive(id: number, isActive: boolean): Promise<SevaType>;

  // Seva Item Management
  createSevaItem(item: InsertSevaItem, adminId: number): Promise<SevaItem>;
  getSevaItemById(id: number): Promise<SevaItem | null>;
  getAllSevaItems(): Promise<SevaItem[]>;
  updateSevaItem(id: number, item: InsertSevaItem): Promise<SevaItem>;
  deleteSevaItem(id: number): Promise<void>;

  // Seva Booking Management
  createSevaBooking(booking: InsertSevaBooking): Promise<SevaBooking>;
  getSevaBookingById(id: number): Promise<SevaBooking | null>;
  getAllSevaBookings(): Promise<SevaBooking[]>;
  updateSevaBooking(id: number, booking: InsertSevaBooking): Promise<SevaBooking>;
  deleteSevaBooking(id: number): Promise<void>;

  // Donation Management
  createDonation(donation: InsertDonation): Promise<Donation>;
  getDonationById(id: number): Promise<Donation | null>;
  getAllDonations(): Promise<Donation[]>;

  // Project Management
  createProject(project: InsertProject, adminId: number): Promise<Project>;
  getProjectById(id: number): Promise<Project | null>;
  getAllProjects(): Promise<Project[]>;
  updateProject(id: number, project: InsertProject): Promise<Project>;
  deleteProject(id: number): Promise<void>;

  // Gallery Management
  createGalleryItem(item: InsertGalleryItem, adminId: number): Promise<GalleryItem>;
  getGalleryItemById(id: number): Promise<GalleryItem | null>;
  getAllGalleryItems(): Promise<GalleryItem[]>;
  deleteGalleryItem(id: number): Promise<void>;

  // Video Management
  createVideoItem(item: InsertVideoItem, adminId: number): Promise<VideoItem>;
  getVideoItemById(id: number): Promise<VideoItem | null>;
  getAllVideoItems(): Promise<VideoItem[]>;
  updateVideoItem(id: number, item: InsertVideoItem): Promise<VideoItem>;
  deleteVideoItem(id: number): Promise<void>;

  // Event Management
  createEvent(event: InsertEvent, adminId: number): Promise<Event>;
  getEventById(id: number): Promise<Event | null>;
  getAllEvents(): Promise<Event[]>;
  updateEvent(id: number, event: InsertEvent): Promise<Event>;
  deleteEvent(id: number): Promise<void>;

  // Notification Management
  createNotification(notification: InsertNotification, adminId: number): Promise<Notification>;
  getNotificationById(id: number): Promise<Notification | null>;
  getAllNotifications(): Promise<Notification[]>;
  getActiveNotifications(): Promise<Notification[]>;
  updateNotification(id: number, notification: InsertNotification): Promise<Notification>;
  deleteNotification(id: number): Promise<void>;

  // Calendar Block Management
  createCalendarBlock(block: InsertCalendarBlock, adminId: number): Promise<CalendarBlock>;
  getCalendarBlockById(id: number): Promise<CalendarBlock | null>;
  getAllCalendarBlocks(): Promise<CalendarBlock[]>;
  getCalendarBlocksByDate(date: Date): Promise<CalendarBlock[]>;
  deleteCalendarBlock(id: number): Promise<void>;

  // YouTube Link Management
  createYoutubeLink(link: InsertYoutubeLink, adminId: number): Promise<YoutubeLink>;
  getYoutubeLinkById(id: number): Promise<YoutubeLink | null>;
  getAllYoutubeLinks(): Promise<YoutubeLink[]>;
  deleteYoutubeLink(id: number): Promise<void>;

  // Hero Image Management
  createHeroImage(image: InsertHeroImage, adminId: number): Promise<HeroImage>;
  getHeroImageById(id: number): Promise<HeroImage | null>;
  getAllHeroImages(): Promise<HeroImage[]>;
  getHeroImagesByPage(page: string): Promise<HeroImage[]>;
  updateHeroImage(id: number, image: Partial<InsertHeroImage>): Promise<HeroImage>;
  deleteHeroImage(id: number): Promise<void>;

  // Intelligent Cropping Methods
  analyzeImageForCropping(heroImageId: number): Promise<HeroImage>;
  applyCropToHeroImage(heroImageId: number, cropId: string): Promise<HeroImage>;
  getHeroImageCropSuggestions(heroImageId: number): Promise<CropSuggestion[]>;

  // Hero Ticker Message Management
  createHeroTickerMessage(message: InsertHeroTickerMessage): Promise<HeroTickerMessage>;
  getHeroTickerMessageById(id: number): Promise<HeroTickerMessage | null>;
  getAllHeroTickerMessages(): Promise<HeroTickerMessage[]>;
  getHeroTickerMessagesByPage(page: string): Promise<HeroTickerMessage[]>;
  updateHeroTickerMessage(id: number, message: Partial<InsertHeroTickerMessage>): Promise<HeroTickerMessage>;
  deleteHeroTickerMessage(id: number): Promise<void>;

  // Search Implementation Methods
  searchSchedules(searchTerm: string): Promise<Schedule[]>;
  searchPrograms(searchTerm: string): Promise<Program[]>;
  searchActivities(searchTerm: string): Promise<Activity[]>;
  searchEvents(searchTerm: string): Promise<Event[]>;

  // Spiritual Activity Tracking Management
  createSpiritualActivityType(type: InsertSpiritualActivityType, adminId: number): Promise<SpiritualActivityType>;
  getSpiritualActivityTypeById(id: number): Promise<SpiritualActivityType | null>;
  getAllSpiritualActivityTypes(): Promise<SpiritualActivityType[]>;
  updateSpiritualActivityType(id: number, type: Partial<InsertSpiritualActivityType>): Promise<SpiritualActivityType>;
  deleteSpiritualActivityType(id: number): Promise<void>;

  createSpiritualActivity(activity: InsertSpiritualActivity): Promise<SpiritualActivity>;
  getSpiritualActivityById(id: number): Promise<SpiritualActivity | null>;
  updateSpiritualActivity(id: number, activity: Partial<InsertSpiritualActivity>): Promise<SpiritualActivity>;
  deleteSpiritualActivity(id: number): Promise<void>;

  createSpiritualActivityLog(log: InsertSpiritualActivityLog): Promise<SpiritualActivityLog>;
  getSpiritualActivityLogById(id: number): Promise<SpiritualActivityLog | null>;
  getSpiritualActivityLogs(activityId: number): Promise<SpiritualActivityLog[]>;
  deleteSpiritualActivityLog(id: number): Promise<void>;

  createSpiritualMilestone(milestone: InsertSpiritualMilestone): Promise<SpiritualMilestone>;
  getSpiritualMilestoneById(id: number): Promise<SpiritualMilestone | null>;
  deleteSpiritualMilestone(id: number): Promise<void>;

  // Devotee Management
  createDevotee(devotee: InsertDevotee): Promise<Devotee>;
  getDevoteeById(id: number): Promise<Devotee | null>;
  getAllDevotees(): Promise<Devotee[]>;
  updateDevotee(id: number, devotee: Partial<InsertDevotee>): Promise<Devotee>;
  deleteDevotee(id: number): Promise<void>;
  getDevoteesByGroup(group: string): Promise<Devotee[]>;
  searchDevotees(query: string): Promise<Devotee[]>;
  getDevoteesByUserId(userId: string): Promise<Devotee[]>;

  // My Profile related methods
  getSevaBookingsByDevoteeId(devoteeId: number): Promise<SevaBooking[]>;
  getDonationsByDevoteeId(devoteeId: number): Promise<Donation[]>;

  // Devotee Achievements
  createDevoteeAchievement(achievement: InsertDevoteeAchievement): Promise<DevoteeAchievement>;
  getDevoteeAchievementById(id: number): Promise<DevoteeAchievement | null>;
  getDevoteeAchievementsByDevoteeId(devoteeId: number): Promise<DevoteeAchievement[]>;
  updateDevoteeAchievement(id: number, achievement: Partial<InsertDevoteeAchievement>): Promise<DevoteeAchievement>;
  deleteDevoteeAchievement(id: number): Promise<void>;

  // Devotee Levels
  createDevoteeLevel(level: InsertDevoteeLevel): Promise<DevoteeLevel>;
  getDevoteeLevelById(id: number): Promise<DevoteeLevel | null>;
  getAllDevoteeLevels(): Promise<DevoteeLevel[]>;
  updateDevoteeLevel(id: number, level: Partial<InsertDevoteeLevel>): Promise<DevoteeLevel>;
  deleteDevoteeLevel(id: number): Promise<void>;

  // LiveStream Management
  createLiveStreamSettings(settings: InsertLiveStreamSettings, adminId: number): Promise<LiveStreamSettings>;
  getLiveStreamSettingsById(id: number): Promise<LiveStreamSettings | null>;
  getActiveLiveStreamSettings(): Promise<LiveStreamSettings | null>;
  updateLiveStreamSettings(id: number, settings: Partial<InsertLiveStreamSettings>): Promise<LiveStreamSettings>;
  deleteLiveStreamSettings(id: number): Promise<void>;

  createLiveStreamChannel(channel: InsertLiveStreamChannel): Promise<LiveStreamChannel>;
  getLiveStreamChannelById(id: number): Promise<LiveStreamChannel | null>;
  getLiveStreamChannelsBySettings(settingsId: number): Promise<LiveStreamChannel[]>;
  updateLiveStreamChannel(id: number, channel: Partial<InsertLiveStreamChannel>): Promise<LiveStreamChannel>;
  deleteLiveStreamChannel(id: number): Promise<void>;

  createLiveStreamSchedule(schedule: InsertLiveStreamSchedule): Promise<LiveStreamSchedule>;
  getLiveStreamScheduleById(id: number): Promise<LiveStreamSchedule | null>;
  getLiveStreamSchedulesBySettings(settingsId: number): Promise<LiveStreamSchedule[]>;
  updateLiveStreamSchedule(id: number, schedule: Partial<InsertLiveStreamSchedule>): Promise<LiveStreamSchedule>;
  deleteLiveStreamSchedule(id: number): Promise<void>;

  createLiveStreamDeity(deity: InsertLiveStreamDeity): Promise<LiveStreamDeity>;
  getLiveStreamDeityById(id: number): Promise<LiveStreamDeity | null>;
  getLiveStreamDeitiesBySettings(settingsId: number): Promise<LiveStreamDeity[]>;
  updateLiveStreamDeity(id: number, deity: Partial<InsertLiveStreamDeity>): Promise<LiveStreamDeity>;
  deleteLiveStreamDeity(id: number): Promise<void>;

  // Badge System Management
  getAllBadgeTypes(): Promise<BadgeType[]>;
  createBadgeType(badgeType: InsertBadgeType): Promise<BadgeType>;
  updateBadgeType(id: number, badgeType: Partial<InsertBadgeType>): Promise<BadgeType>;
  deleteBadgeType(id: number): Promise<void>;
  getBadgeTypeById(id: number): Promise<BadgeType | null>;

  resetDefaultAdminPassword(): Promise<AdminUser | null>;
}

export class DatabaseStorage implements IStorage {
  public attachedAssetsDir: string;

  constructor() {
    this.attachedAssetsDir = path.join(process.cwd(), 'attached_assets');
    this.initializeData();
  }

  private async initializeData() {
    try {
      // Create default admin if none exists
      const existingAdmin = await this.getAdminByUsername("admin");
      if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash("password", 10);
        await this.createAdmin({
          username: "admin",
          password: hashedPassword,
        });
      }
    } catch (error) {
      console.error("Error initializing default admin:", error);
    }
  }

  // Admin user management
  async createAdmin(admin: InsertAdmin): Promise<AdminUser> {
    const [newAdmin] = await db.insert(adminUsers).values(admin).returning();
    return newAdmin;
  }

  async getAdminByUsername(username: string): Promise<AdminUser | null> {
    const [admin] = await db.select().from(adminUsers).where(eq(adminUsers.username, username));
    return admin || null;
  }

  async getAdminById(id: number): Promise<AdminUser | null> {
    const [admin] = await db.select().from(adminUsers).where(eq(adminUsers.id, id));
    return admin || null;
  }

  async verifyAdmin(username: string, password: string): Promise<AdminUser | null> {
    const admin = await this.getAdminByUsername(username);
    if (!admin) return null;
    
    const isValid = await bcrypt.compare(password, admin.password);
    return isValid ? admin : null;
  }

  async getAllAdminUsers(): Promise<AdminUser[]> {
    return await db.select().from(adminUsers).orderBy(asc(adminUsers.username));
  }

  async deleteAdminUser(id: number): Promise<void> {
    await db.delete(adminUsers).where(eq(adminUsers.id, id));
  }

  // User Authentication for Seva App
  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    if (!email) return null;
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || null;
  }

  async getUserByPhone(phone: string): Promise<User | null> {
    if (!phone) return null;
    const [user] = await db.select().from(users).where(eq(users.mobileNumber, phone));
    return user || null;
  }

  async getUserByIdentifier(identifier: string): Promise<User | null> {
    // Try email first, then phone
    const emailUser = await this.getUserByEmail(identifier);
    if (emailUser) return emailUser;
    
    return await this.getUserByPhone(identifier);
  }

  async getUserById(id: number): Promise<User | null> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || null;
  }

  async verifyUser(email: string, password: string): Promise<User | null> {
    const user = await this.getUserByEmail(email);
    if (!user || !user.password) return null;
    
    const isValid = await bcrypt.compare(password, user.password);
    return isValid ? user : null;
  }

  async verifyUserByIdentifier(identifier: string, password?: string): Promise<User | null> {
    const user = await this.getUserByIdentifier(identifier);
    if (!user) return null;
    
    if (password && user.password) {
      const isValid = await bcrypt.compare(password, user.password);
      return isValid ? user : null;
    }
    
    return user;
  }

  async updateUserLastLogin(id: number): Promise<void> {
    await db.update(users)
      .set({ lastLogin: new Date() })
      .where(eq(users.id, id));
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(asc(users.name));
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User> {
    const [updatedUser] = await db.update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return updatedUser;
  }

  async deleteUser(id: number): Promise<void> {
    await db.delete(users).where(eq(users.id, id));
  }

  // Password Reset Methods
  async setUserResetToken(userId: number, token: string, expiry: Date): Promise<void> {
    await db.update(users)
      .set({ 
        resetToken: token, 
        resetTokenExpiry: expiry,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId));
  }

  async getUserByResetToken(token: string): Promise<any | null> {
    const [user] = await db.select().from(users).where(eq(users.resetToken, token));
    return user || null;
  }

  async updateUserPassword(userId: number, hashedPassword: string): Promise<void> {
    await db.update(users)
      .set({ 
        password: hashedPassword,
        resetToken: null,
        resetTokenExpiry: null,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId));
  }

  async clearUserResetToken(userId: number): Promise<void> {
    await db.update(users)
      .set({ 
        resetToken: null,
        resetTokenExpiry: null,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId));
  }

  // Replit Auth User Management (for social login integration)
  async getReplitAuthUser(id: string): Promise<ReplitAuthUser | undefined> {
    const [user] = await db.select().from(replitAuthUsers).where(eq(replitAuthUsers.id, id));
    return user;
  }

  async upsertReplitAuthUser(userData: UpsertReplitAuthUser): Promise<ReplitAuthUser> {
    const [user] = await db
      .insert(replitAuthUsers)
      .values(userData)
      .onConflictDoUpdate({
        target: replitAuthUsers.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async linkReplitAuthToUser(replitAuthId: string, userId: number): Promise<void> {
    await db.update(replitAuthUsers)
      .set({ linkedUserId: userId })
      .where(eq(replitAuthUsers.id, replitAuthId));
  }

  // Direct OAuth User Management (for Google, Facebook, Twitter/X)
  async getOAuthUser(id: string): Promise<OAuthUser | undefined> {
    const [user] = await db.select().from(oauthUsers).where(eq(oauthUsers.id, id));
    return user;
  }

  async getOAuthUserByProviderId(provider: string, providerId: string): Promise<OAuthUser | undefined> {
    const [user] = await db.select().from(oauthUsers)
      .where(and(
        eq(oauthUsers.provider, provider),
        eq(oauthUsers.providerId, providerId)
      ));
    return user;
  }

  async upsertOAuthUser(userData: UpsertOAuthUser): Promise<OAuthUser> {
    const [user] = await db
      .insert(oauthUsers)
      .values(userData)
      .onConflictDoUpdate({
        target: [oauthUsers.provider, oauthUsers.providerId],
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async linkOAuthToUser(oauthUserId: string, userId: number): Promise<void> {
    await db.update(oauthUsers)
      .set({ linkedUserId: userId })
      .where(eq(oauthUsers.id, oauthUserId));
  }

  // Staff Management (using admin users for now)
  async createStaffUser(staff: {
    username: string;
    password: string;
    role: string;
    department: string;
    name: string;
    email: string;
  }): Promise<any> {
    const hashedPassword = await bcrypt.hash(staff.password, 10);
    const [newStaff] = await db.insert(adminUsers).values({
      username: staff.username,
      password: hashedPassword,
      mobileNumber: staff.email // Store email in mobile field for now
    }).returning();
    return newStaff;
  }

  async getStaffUserById(id: number): Promise<any | null> {
    return await this.getAdminById(id);
  }

  async getStaffUserByUsername(username: string): Promise<any | null> {
    return await this.getAdminByUsername(username);
  }

  async getAllStaffUsers(): Promise<any[]> {
    return await this.getAllAdminUsers();
  }

  async updateStaffUser(id: number, data: Partial<any>): Promise<any> {
    const updateData: any = {};
    if (data.password) {
      updateData.password = await bcrypt.hash(data.password, 10);
    }
    if (data.email) {
      updateData.mobileNumber = data.email;
    }
    
    const [updatedStaff] = await db.update(adminUsers)
      .set(updateData)
      .where(eq(adminUsers.id, id))
      .returning();
    return updatedStaff;
  }

  async deleteStaffUser(id: number): Promise<void> {
    await this.deleteAdminUser(id);
  }

  // Content management - Schedules
  async getAllSchedules(): Promise<Schedule[]> {
    return await db.select().from(templeSchedules).orderBy(asc(templeSchedules.time));
  }

  async createSchedule(schedule: InsertSchedule, adminId: number): Promise<Schedule> {
    const [newSchedule] = await db.insert(templeSchedules).values({
      ...schedule,
      createdBy: adminId
    }).returning();
    return newSchedule;
  }

  async updateSchedule(id: number, schedule: InsertSchedule): Promise<Schedule> {
    const [updatedSchedule] = await db.update(templeSchedules)
      .set({
        ...schedule,
        updatedAt: new Date()
      })
      .where(eq(templeSchedules.id, id))
      .returning();
    return updatedSchedule;
  }

  async deleteSchedule(id: number): Promise<void> {
    await db.delete(templeSchedules).where(eq(templeSchedules.id, id));
  }

  // Content management - Programs
  async getAllPrograms(): Promise<Program[]> {
    return await db.select().from(educationalPrograms).orderBy(asc(educationalPrograms.name));
  }

  async createProgram(program: InsertProgram, adminId: number): Promise<Program> {
    const [newProgram] = await db.insert(educationalPrograms).values({
      ...program,
      createdBy: adminId
    }).returning();
    return newProgram;
  }

  async updateProgram(id: number, program: InsertProgram): Promise<Program> {
    const [updatedProgram] = await db.update(educationalPrograms)
      .set({
        ...program,
        updatedAt: new Date()
      })
      .where(eq(educationalPrograms.id, id))
      .returning();
    return updatedProgram;
  }

  async deleteProgram(id: number): Promise<void> {
    await db.delete(educationalPrograms).where(eq(educationalPrograms.id, id));
  }

  // Content management - Activities
  async getAllActivities(): Promise<Activity[]> {
    return await db.select().from(socialActivities).orderBy(desc(socialActivities.date));
  }

  async createActivity(activity: InsertActivity, adminId: number): Promise<Activity> {
    const [newActivity] = await db.insert(socialActivities).values({
      ...activity,
      createdBy: adminId
    }).returning();
    return newActivity;
  }

  async updateActivity(id: number, activity: InsertActivity): Promise<Activity> {
    const [updatedActivity] = await db.update(socialActivities)
      .set({
        ...activity,
        updatedAt: new Date()
      })
      .where(eq(socialActivities.id, id))
      .returning();
    return updatedActivity;
  }

  async deleteActivity(id: number): Promise<void> {
    await db.delete(socialActivities).where(eq(socialActivities.id, id));
  }

  // Contact form
  async createContactMessage(message: InsertContact): Promise<ContactMessage> {
    const [newMessage] = await db.insert(contactMessages).values(message).returning();
    return newMessage;
  }

  // User Journey Management  
  async getUserPreferences(userId: string): Promise<UserPreference | null> {
    const [preference] = await db.select().from(userPreferences).where(eq(userPreferences.userId, userId));
    return preference || null;
  }

  async updateUserPreferences(userId: string, preferences: any): Promise<UserPreference> {
    const existing = await this.getUserPreferences(userId);
    
    if (existing) {
      const [updated] = await db.update(userPreferences)
        .set({
          preferences,
          updatedAt: new Date()
        })
        .where(eq(userPreferences.userId, userId))
        .returning();
      return updated;
    } else {
      const [newPreference] = await db.insert(userPreferences).values({
        userId,
        preferences
      }).returning();
      return newPreference;
    }
  }

  async getPersonalizedContent(userId: string): Promise<PersonalizedContent[]> {
    return await db.select().from(personalizedContent)
      .where(eq(personalizedContent.userId, userId))
      .orderBy(desc(personalizedContent.priority));
  }

  async trackUserJourney(userId: string, type: string, data: any): Promise<void> {
    await db.insert(journeyTracking).values({
      userId,
      pageVisited: data.pageVisited || type,
      timeSpent: data.timeSpent || 0,
      interactionType: type
    });
  }

  // User Onboarding Management
  async getUserOnboarding(userId: string): Promise<UserOnboarding | null> {
    const [onboarding] = await db.select().from(userOnboarding).where(eq(userOnboarding.userId, userId));
    return onboarding || null;
  }

  async createUserOnboarding(userId: string, data: InsertOnboarding): Promise<UserOnboarding> {
    const [newOnboarding] = await db.insert(userOnboarding).values({
      ...data,
      userId
    }).returning();
    return newOnboarding;
  }

  async updateUserOnboarding(userId: string, data: Partial<InsertOnboarding>): Promise<UserOnboarding> {
    const [updated] = await db.update(userOnboarding)
      .set({
        ...data,
        updatedAt: new Date()
      })
      .where(eq(userOnboarding.userId, userId))
      .returning();
    return updated;
  }

  async completeUserOnboarding(userId: string): Promise<UserOnboarding> {
    const [completed] = await db.update(userOnboarding)
      .set({
        isCompleted: true,
        updatedAt: new Date()
      })
      .where(eq(userOnboarding.userId, userId))
      .returning();
    return completed;
  }

  // Feedback Survey Methods
  async createSurvey(survey: InsertSurvey, adminId: number): Promise<FeedbackSurvey> {
    const [newSurvey] = await db.insert(feedbackSurveys).values({
      ...survey,
      createdBy: adminId
    }).returning();
    return newSurvey;
  }

  async getSurvey(id: number): Promise<FeedbackSurvey | null> {
    const [survey] = await db.select().from(feedbackSurveys).where(eq(feedbackSurveys.id, id));
    return survey || null;
  }

  async getActiveSurveys(): Promise<FeedbackSurvey[]> {
    return await db.select().from(feedbackSurveys)
      .where(eq(feedbackSurveys.isActive, true))
      .orderBy(desc(feedbackSurveys.createdAt));
  }

  async getSurveyQuestions(surveyId: number): Promise<SurveyQuestion[]> {
    return await db.select().from(surveyQuestions)
      .where(eq(surveyQuestions.surveyId, surveyId))
      .orderBy(asc(surveyQuestions.order));
  }

  async createSurveyQuestion(question: InsertQuestion): Promise<SurveyQuestion> {
    const [newQuestion] = await db.insert(surveyQuestions).values(question).returning();
    return newQuestion;
  }

  async submitSurveyResponse(response: InsertResponse): Promise<SurveyResponse> {
    const [newResponse] = await db.insert(surveyResponses).values(response).returning();
    return newResponse;
  }

  async getSurveyResponses(surveyId: number): Promise<SurveyResponse[]> {
    return await db.select().from(surveyResponses)
      .where(eq(surveyResponses.surveyId, surveyId))
      .orderBy(desc(surveyResponses.createdAt));
  }

  // Fitness Program Management
  async getAllFitnessPrograms(): Promise<FitnessProgram[]> {
    return await db.select().from(fitnessPrograms).orderBy(asc(fitnessPrograms.name));
  }

  async getFitnessProgram(id: number): Promise<FitnessProgram | null> {
    const [program] = await db.select().from(fitnessPrograms).where(eq(fitnessPrograms.id, id));
    return program || null;
  }

  async createFitnessProgram(program: InsertFitnessProgram, adminId: number): Promise<FitnessProgram> {
    const [newProgram] = await db.insert(fitnessPrograms).values({
      ...program,
      createdBy: adminId
    }).returning();
    return newProgram;
  }

  async updateFitnessProgram(id: number, program: InsertFitnessProgram): Promise<FitnessProgram> {
    const [updated] = await db.update(fitnessPrograms)
      .set({
        ...program,
        updatedAt: new Date()
      })
      .where(eq(fitnessPrograms.id, id))
      .returning();
    return updated;
  }

  async deleteFitnessProgram(id: number): Promise<void> {
    await db.delete(fitnessPrograms).where(eq(fitnessPrograms.id, id));
  }

  // Fitness Preferences
  async getFitnessPreferences(userId: string): Promise<FitnessPreference | null> {
    const [preference] = await db.select().from(fitnessPreferences).where(eq(fitnessPreferences.userId, userId));
    return preference || null;
  }

  async updateFitnessPreferences(userId: string, preferences: InsertFitnessPreference): Promise<FitnessPreference> {
    const existing = await this.getFitnessPreferences(userId);
    
    if (existing) {
      const [updated] = await db.update(fitnessPreferences)
        .set({
          ...preferences,
          updatedAt: new Date()
        })
        .where(eq(fitnessPreferences.userId, userId))
        .returning();
      return updated;
    } else {
      const [newPreference] = await db.insert(fitnessPreferences).values({
        ...preferences,
        userId
      }).returning();
      return newPreference;
    }
  }

  // Fitness Recommendations
  async getFitnessRecommendations(userId: string): Promise<FitnessRecommendation[]> {
    return await db.select().from(fitnessRecommendations)
      .where(eq(fitnessRecommendations.userId, userId))
      .orderBy(desc(fitnessRecommendations.matchScore));
  }

  async generateFitnessRecommendations(userId: string): Promise<FitnessRecommendation[]> {
    // This is a simplified implementation
    const programs = await this.getAllFitnessPrograms();
    const recommendations: FitnessRecommendation[] = [];
    
    for (const program of programs) {
      const [newRec] = await db.insert(fitnessRecommendations).values({
        userId,
        programId: program.id,
        matchScore: Math.floor(Math.random() * 100) // Simple random score for now
      }).returning();
      recommendations.push(newRec);
    }
    
    return recommendations;
  }

  // Seva Groups Management
  async getAllSevaGroups(): Promise<SevaGroup[]> {
    return await db.select().from(sevaGroups)
      .where(eq(sevaGroups.isEnabled, true))
      .orderBy(asc(sevaGroups.name));
  }

  async getSevaGroupById(id: number): Promise<SevaGroup | null> {
    const [sevaGroup] = await db.select().from(sevaGroups).where(eq(sevaGroups.id, id));
    return sevaGroup || null;
  }

  async createSevaGroup(group: InsertSevaGroup, adminId: number): Promise<SevaGroup> {
    const [newGroup] = await db.insert(sevaGroups).values({
      ...group,
      createdBy: adminId,
    }).returning();
    return newGroup;
  }

  async updateSevaGroup(id: number, group: InsertSevaGroup): Promise<SevaGroup> {
    const [updated] = await db.update(sevaGroups)
      .set(group)
      .where(eq(sevaGroups.id, id))
      .returning();
    return updated;
  }

  async deleteSevaGroup(id: number): Promise<void> {
    await db.delete(sevaGroups).where(eq(sevaGroups.id, id));
  }

  async toggleSevaGroupEnabled(id: number, isEnabled: boolean): Promise<SevaGroup> {
    const [updated] = await db.update(sevaGroups)
      .set({ isEnabled })
      .where(eq(sevaGroups.id, id))
      .returning();
    return updated;
  }

  // Seva Types Management
  async createSevaType(sevaType: InsertSevaType, adminId: number): Promise<SevaType> {
    const sevaTypeData = {
      ...sevaType,
      price: sevaType.price ? String(sevaType.price) : "0",
      createdBy: adminId
    };
    const [newSevaType] = await db.insert(sevaTypes).values(sevaTypeData).returning();
    return newSevaType;
  }

  async getSevaTypeById(id: number): Promise<SevaType | null> {
    const [sevaType] = await db.select().from(sevaTypes).where(eq(sevaTypes.id, id));
    return sevaType || null;
  }

  async getAllSevaTypes(): Promise<SevaType[]> {
    return await db.select().from(sevaTypes)
      .where(eq(sevaTypes.isActive, true))
      .orderBy(asc(sevaTypes.name));
  }

  async updateSevaType(id: number, sevaType: Partial<InsertSevaType>): Promise<SevaType> {
    const updateData = {
      ...sevaType,
      price: sevaType.price ? String(sevaType.price) : undefined,
      updatedAt: new Date()
    };
    const [updated] = await db.update(sevaTypes)
      .set(updateData)
      .where(eq(sevaTypes.id, id))
      .returning();
    return updated;
  }

  async deleteSevaType(id: number): Promise<void> {
    await db.delete(sevaTypes).where(eq(sevaTypes.id, id));
  }

  async toggleSevaTypeActive(id: number, isActive: boolean): Promise<SevaType> {
    const [updated] = await db.update(sevaTypes)
      .set({
        isActive,
        updatedAt: new Date()
      })
      .where(eq(sevaTypes.id, id))
      .returning();
    return updated;
  }

  // Seva Item Management
  async createSevaItem(item: InsertSevaItem, adminId: number): Promise<SevaItem> {
    const [newItem] = await db.insert(sevaItems).values({
      ...item,
      createdBy: adminId
    }).returning();
    return newItem;
  }

  async getSevaItemById(id: number): Promise<SevaItem | null> {
    const [item] = await db.select().from(sevaItems).where(eq(sevaItems.id, id));
    return item || null;
  }

  async getAllSevaItems(): Promise<SevaItem[]> {
    return await db.select().from(sevaItems).orderBy(asc(sevaItems.name));
  }


  async updateSevaItem(id: number, item: InsertSevaItem): Promise<SevaItem> {
    const [updated] = await db.update(sevaItems)
      .set({
        ...item,
        updatedAt: new Date()
      })
      .where(eq(sevaItems.id, id))
      .returning();
    return updated;
  }

  async deleteSevaItem(id: number): Promise<void> {
    await db.delete(sevaItems).where(eq(sevaItems.id, id));
  }

  // Seva Booking Management
  async createSevaBooking(booking: InsertSevaBooking): Promise<SevaBooking> {
    const [newBooking] = await db.insert(sevaBookings).values(booking).returning();
    return newBooking;
  }

  async getSevaBookingById(id: number): Promise<SevaBooking | null> {
    const [booking] = await db.select().from(sevaBookings).where(eq(sevaBookings.id, id));
    return booking || null;
  }

  async getAllSevaBookings(): Promise<SevaBooking[]> {
    return await db.select().from(sevaBookings).orderBy(desc(sevaBookings.createdAt));
  }

  async updateSevaBooking(id: number, booking: InsertSevaBooking): Promise<SevaBooking> {
    const [updated] = await db.update(sevaBookings)
      .set({
        ...booking,
        updatedAt: new Date()
      })
      .where(eq(sevaBookings.id, id))
      .returning();
    return updated;
  }

  async deleteSevaBooking(id: number): Promise<void> {
    await db.delete(sevaBookings).where(eq(sevaBookings.id, id));
  }

  // Donation Management
  async createDonation(donation: InsertDonation): Promise<Donation> {
    const [newDonation] = await db.insert(donations).values(donation).returning();
    return newDonation;
  }

  async getDonationById(id: number): Promise<Donation | null> {
    const [donation] = await db.select().from(donations).where(eq(donations.id, id));
    return donation || null;
  }

  async getAllDonations(): Promise<Donation[]> {
    return await db.select().from(donations).orderBy(desc(donations.createdAt));
  }

  // Project Management
  async createProject(project: InsertProject, adminId: number): Promise<Project> {
    const [newProject] = await db.insert(projects).values({
      ...project,
      createdBy: adminId
    }).returning();
    return newProject;
  }

  async getProjectById(id: number): Promise<Project | null> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project || null;
  }

  async getAllProjects(): Promise<Project[]> {
    return await db.select().from(projects).orderBy(desc(projects.createdAt));
  }

  async updateProject(id: number, project: InsertProject): Promise<Project> {
    const [updated] = await db.update(projects)
      .set({
        ...project,
        updatedAt: new Date()
      })
      .where(eq(projects.id, id))
      .returning();
    return updated;
  }

  async deleteProject(id: number): Promise<void> {
    await db.delete(projects).where(eq(projects.id, id));
  }

  // Gallery Management
  async createGalleryItem(item: InsertGalleryItem, adminId: number): Promise<GalleryItem> {
    const [newItem] = await db.insert(gallery).values({
      ...item,
      createdBy: adminId
    }).returning();
    return newItem;
  }

  async getGalleryItemById(id: number): Promise<GalleryItem | null> {
    const [item] = await db.select().from(gallery).where(eq(gallery.id, id));
    return item || null;
  }

  async getAllGalleryItems(): Promise<GalleryItem[]> {
    return await db.select().from(gallery).orderBy(desc(gallery.createdAt));
  }

  async deleteGalleryItem(id: number): Promise<void> {
    await db.delete(gallery).where(eq(gallery.id, id));
  }

  // Video Management
  async createVideoItem(item: InsertVideoItem, adminId: number): Promise<VideoItem> {
    const [newItem] = await db.insert(videos).values({
      ...item,
      createdBy: adminId
    }).returning();
    return newItem;
  }

  async getVideoItemById(id: number): Promise<VideoItem | null> {
    const [item] = await db.select().from(videos).where(eq(videos.id, id));
    return item || null;
  }

  async getAllVideoItems(): Promise<VideoItem[]> {
    return await db.select().from(videos).orderBy(desc(videos.createdAt));
  }

  async updateVideoItem(id: number, item: InsertVideoItem): Promise<VideoItem> {
    const [updated] = await db.update(videos)
      .set(item)
      .where(eq(videos.id, id))
      .returning();
    return updated;
  }

  async deleteVideoItem(id: number): Promise<void> {
    await db.delete(videos).where(eq(videos.id, id));
  }

  // Event Management
  async createEvent(event: InsertEvent, adminId: number): Promise<Event> {
    const [newEvent] = await db.insert(events).values({
      ...event,
      createdBy: adminId
    }).returning();
    return newEvent;
  }

  async getEventById(id: number): Promise<Event | null> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event || null;
  }

  async getAllEvents(): Promise<Event[]> {
    return await db.select().from(events).orderBy(desc(events.date));
  }

  async updateEvent(id: number, event: InsertEvent): Promise<Event> {
    const [updated] = await db.update(events)
      .set({
        ...event,
        updatedAt: new Date()
      })
      .where(eq(events.id, id))
      .returning();
    return updated;
  }

  async deleteEvent(id: number): Promise<void> {
    await db.delete(events).where(eq(events.id, id));
  }

  // Notification Management
  async createNotification(notification: InsertNotification, adminId: number): Promise<Notification> {
    const [newNotification] = await db.insert(notifications).values({
      ...notification,
      createdBy: adminId
    }).returning();
    return newNotification;
  }

  async getNotificationById(id: number): Promise<Notification | null> {
    const [notification] = await db.select().from(notifications).where(eq(notifications.id, id));
    return notification || null;
  }

  async getAllNotifications(): Promise<Notification[]> {
    return await db.select().from(notifications).orderBy(desc(notifications.createdAt));
  }

  async getActiveNotifications(): Promise<Notification[]> {
    const now = new Date();
    return await db.select().from(notifications)
      .where(
        and(
          eq(notifications.status, 'active'),
          sql`${notifications.validFrom} <= ${now}`,
          or(
            sql`${notifications.validUntil} IS NULL`,
            sql`${notifications.validUntil} > ${now}`
          )
        )
      )
      .orderBy(desc(notifications.validFrom));
  }

  async updateNotification(id: number, notification: InsertNotification): Promise<Notification> {
    const [updated] = await db.update(notifications)
      .set(notification)
      .where(eq(notifications.id, id))
      .returning();
    return updated;
  }

  async deleteNotification(id: number): Promise<void> {
    await db.delete(notifications).where(eq(notifications.id, id));
  }

  // Calendar Block Management
  async createCalendarBlock(block: InsertCalendarBlock, adminId: number): Promise<CalendarBlock> {
    const [newBlock] = await db.insert(calendarBlocks).values({
      ...block,
      createdBy: adminId
    }).returning();
    return newBlock;
  }

  async getCalendarBlockById(id: number): Promise<CalendarBlock | null> {
    const [block] = await db.select().from(calendarBlocks).where(eq(calendarBlocks.id, id));
    return block || null;
  }

  async getAllCalendarBlocks(): Promise<CalendarBlock[]> {
    return await db.select().from(calendarBlocks).orderBy(desc(calendarBlocks.date));
  }

  async getCalendarBlocksByDate(date: Date): Promise<CalendarBlock[]> {
    return await db.select().from(calendarBlocks)
      .where(eq(calendarBlocks.date, date.toISOString().split('T')[0]))
      .orderBy(asc(calendarBlocks.reason));
  }

  async deleteCalendarBlock(id: number): Promise<void> {
    await db.delete(calendarBlocks).where(eq(calendarBlocks.id, id));
  }

  // YouTube Link Management
  async createYoutubeLink(link: InsertYoutubeLink, adminId: number): Promise<YoutubeLink> {
    const [newLink] = await db.insert(youtubeLinks).values({
      ...link,
      createdBy: adminId
    }).returning();
    return newLink;
  }

  async getYoutubeLinkById(id: number): Promise<YoutubeLink | null> {
    const [link] = await db.select().from(youtubeLinks).where(eq(youtubeLinks.id, id));
    return link || null;
  }

  async getAllYoutubeLinks(): Promise<YoutubeLink[]> {
    return await db.select().from(youtubeLinks).orderBy(asc(youtubeLinks.title));
  }

  async deleteYoutubeLink(id: number): Promise<void> {
    await db.delete(youtubeLinks).where(eq(youtubeLinks.id, id));
  }

  // Hero Image Management
  async createHeroImage(image: InsertHeroImage, adminId: number): Promise<HeroImage> {
    const [newImage] = await db.insert(heroImages).values(image).returning();
    return {
      ...newImage,
      cropSuggestions: newImage.cropSuggestions as CropSuggestion[] | null,
      imageAnalysis: newImage.imageAnalysis as ImageAnalysis | null,
      cropHistory: newImage.cropHistory as CropSuggestion[] | null
    };
  }

  async getHeroImageById(id: number): Promise<HeroImage | null> {
    const [image] = await db.select().from(heroImages).where(eq(heroImages.id, id));
    if (!image) return null;
    return {
      ...image,
      cropSuggestions: image.cropSuggestions as CropSuggestion[] | null,
      imageAnalysis: image.imageAnalysis as ImageAnalysis | null,
      cropHistory: image.cropHistory as CropSuggestion[] | null
    };
  }

  async getAllHeroImages(): Promise<HeroImage[]> {
    const images = await db.select().from(heroImages).orderBy(asc(heroImages.position), desc(heroImages.createdAt));
    return images.map(image => ({
      ...image,
      cropSuggestions: image.cropSuggestions as CropSuggestion[] | null,
      imageAnalysis: image.imageAnalysis as ImageAnalysis | null,
      cropHistory: image.cropHistory as CropSuggestion[] | null
    }));
  }

  async getHeroImagesByPage(page: string): Promise<HeroImage[]> {
    const images = await db.select().from(heroImages)
      .where(and(eq(heroImages.page, page), eq(heroImages.isActive, true)))
      .orderBy(asc(heroImages.position));
    return images.map(image => ({
      ...image,
      cropSuggestions: image.cropSuggestions as CropSuggestion[] | null,
      imageAnalysis: image.imageAnalysis as ImageAnalysis | null,
      cropHistory: image.cropHistory as CropSuggestion[] | null
    }));
  }

  async updateHeroImage(id: number, image: Partial<InsertHeroImage>): Promise<HeroImage> {
    const [updated] = await db.update(heroImages)
      .set(image)
      .where(eq(heroImages.id, id))
      .returning();
    return {
      ...updated,
      cropSuggestions: updated.cropSuggestions as CropSuggestion[] | null,
      imageAnalysis: updated.imageAnalysis as ImageAnalysis | null,
      cropHistory: updated.cropHistory as CropSuggestion[] | null
    };
  }

  async deleteHeroImage(id: number): Promise<void> {
    await db.delete(heroImages).where(eq(heroImages.id, id));
  }

  // Intelligent Cropping Methods (simplified implementations)
  async analyzeImageForCropping(heroImageId: number): Promise<HeroImage> {
    // Simplified - just return the existing image
    const image = await this.getHeroImageById(heroImageId);
    if (!image) throw new Error("Hero image not found");
    return image;
  }

  async applyCropToHeroImage(heroImageId: number, cropId: string): Promise<HeroImage> {
    // Simplified - just return the existing image
    const image = await this.getHeroImageById(heroImageId);
    if (!image) throw new Error("Hero image not found");
    return image;
  }

  async getHeroImageCropSuggestions(heroImageId: number): Promise<CropSuggestion[]> {
    // Simplified - return empty array
    return [];
  }

  // Hero Ticker Message Management
  async createHeroTickerMessage(message: InsertHeroTickerMessage): Promise<HeroTickerMessage> {
    const [newMessage] = await db.insert(heroTickerMessages).values(message).returning();
    return newMessage;
  }

  async getHeroTickerMessageById(id: number): Promise<HeroTickerMessage | null> {
    const [message] = await db.select().from(heroTickerMessages).where(eq(heroTickerMessages.id, id));
    return message || null;
  }

  async getAllHeroTickerMessages(): Promise<HeroTickerMessage[]> {
    return await db.select().from(heroTickerMessages).orderBy(asc(heroTickerMessages.position), desc(heroTickerMessages.createdAt));
  }

  async getHeroTickerMessagesByPage(page: string): Promise<HeroTickerMessage[]> {
    return await db.select().from(heroTickerMessages)
      .where(and(eq(heroTickerMessages.page, page), eq(heroTickerMessages.isActive, true)))
      .orderBy(asc(heroTickerMessages.position));
  }

  async updateHeroTickerMessage(id: number, message: Partial<InsertHeroTickerMessage>): Promise<HeroTickerMessage> {
    const [updated] = await db.update(heroTickerMessages)
      .set(message)
      .where(eq(heroTickerMessages.id, id))
      .returning();
    return updated;
  }

  async deleteHeroTickerMessage(id: number): Promise<void> {
    await db.delete(heroTickerMessages).where(eq(heroTickerMessages.id, id));
  }

  // Search Implementation Methods
  async searchSchedules(searchTerm: string): Promise<Schedule[]> {
    return await db.select().from(templeSchedules)
      .where(
        or(
          ilike(templeSchedules.title, `%${searchTerm}%`),
          ilike(templeSchedules.description, `%${searchTerm}%`)
        )
      );
  }

  async searchPrograms(searchTerm: string): Promise<Program[]> {
    return await db.select().from(educationalPrograms)
      .where(
        or(
          ilike(educationalPrograms.name, `%${searchTerm}%`),
          ilike(educationalPrograms.description, `%${searchTerm}%`)
        )
      );
  }

  async searchActivities(searchTerm: string): Promise<Activity[]> {
    return await db.select().from(socialActivities)
      .where(
        or(
          ilike(socialActivities.title, `%${searchTerm}%`),
          ilike(socialActivities.description, `%${searchTerm}%`)
        )
      );
  }

  async searchEvents(searchTerm: string): Promise<Event[]> {
    return await db.select().from(events)
      .where(
        or(
          ilike(events.title, `%${searchTerm}%`),
          ilike(events.description, `%${searchTerm}%`)
        )
      );
  }

  // Spiritual Activity Tracking Management (simplified implementations)
  async createSpiritualActivityType(type: InsertSpiritualActivityType, adminId: number): Promise<SpiritualActivityType> {
    const [newType] = await db.insert(spiritualActivityTypes).values({
      ...type,
      createdBy: adminId
    }).returning();
    return newType;
  }

  async getSpiritualActivityTypeById(id: number): Promise<SpiritualActivityType | null> {
    const [type] = await db.select().from(spiritualActivityTypes).where(eq(spiritualActivityTypes.id, id));
    return type || null;
  }

  async getAllSpiritualActivityTypes(): Promise<SpiritualActivityType[]> {
    return await db.select().from(spiritualActivityTypes)
      .where(eq(spiritualActivityTypes.isActive, true))
      .orderBy(asc(spiritualActivityTypes.name));
  }

  async updateSpiritualActivityType(id: number, type: Partial<InsertSpiritualActivityType>): Promise<SpiritualActivityType> {
    const [updated] = await db.update(spiritualActivityTypes)
      .set({
        ...type,
        updatedAt: new Date()
      })
      .where(eq(spiritualActivityTypes.id, id))
      .returning();
    return updated;
  }

  async deleteSpiritualActivityType(id: number): Promise<void> {
    await db.delete(spiritualActivityTypes).where(eq(spiritualActivityTypes.id, id));
  }

  async createSpiritualActivity(activity: InsertSpiritualActivity): Promise<SpiritualActivity> {
    const [newActivity] = await db.insert(spiritualActivities).values(activity).returning();
    return newActivity;
  }

  async getSpiritualActivityById(id: number): Promise<SpiritualActivity | null> {
    const [activity] = await db.select().from(spiritualActivities).where(eq(spiritualActivities.id, id));
    return activity || null;
  }

  async updateSpiritualActivity(id: number, activity: Partial<InsertSpiritualActivity>): Promise<SpiritualActivity> {
    const [updated] = await db.update(spiritualActivities)
      .set({
        ...activity,
        updatedAt: new Date()
      })
      .where(eq(spiritualActivities.id, id))
      .returning();
    return updated;
  }

  async deleteSpiritualActivity(id: number): Promise<void> {
    await db.delete(spiritualActivities).where(eq(spiritualActivities.id, id));
  }

  async createSpiritualActivityLog(log: InsertSpiritualActivityLog): Promise<SpiritualActivityLog> {
    const [newLog] = await db.insert(spiritualActivityLogs).values(log).returning();
    return newLog;
  }

  async getSpiritualActivityLogById(id: number): Promise<SpiritualActivityLog | null> {
    const [log] = await db.select().from(spiritualActivityLogs).where(eq(spiritualActivityLogs.id, id));
    return log || null;
  }

  async getSpiritualActivityLogs(activityId: number): Promise<SpiritualActivityLog[]> {
    return await db.select().from(spiritualActivityLogs)
      .where(eq(spiritualActivityLogs.activityId, activityId))
      .orderBy(desc(spiritualActivityLogs.date));
  }

  async deleteSpiritualActivityLog(id: number): Promise<void> {
    await db.delete(spiritualActivityLogs).where(eq(spiritualActivityLogs.id, id));
  }

  async createSpiritualMilestone(milestone: InsertSpiritualMilestone): Promise<SpiritualMilestone> {
    const [newMilestone] = await db.insert(spiritualMilestones).values(milestone).returning();
    return newMilestone;
  }

  async getSpiritualMilestoneById(id: number): Promise<SpiritualMilestone | null> {
    const [milestone] = await db.select().from(spiritualMilestones).where(eq(spiritualMilestones.id, id));
    return milestone || null;
  }

  async deleteSpiritualMilestone(id: number): Promise<void> {
    await db.delete(spiritualMilestones).where(eq(spiritualMilestones.id, id));
  }

  // Devotee Management
  async createDevotee(devotee: InsertDevotee): Promise<Devotee> {
    const [newDevotee] = await db.insert(devotees).values(devotee).returning();
    return newDevotee;
  }

  async getDevoteeById(id: number): Promise<Devotee | null> {
    const [devotee] = await db.select().from(devotees).where(eq(devotees.id, id));
    return devotee || null;
  }

  async getAllDevotees(): Promise<Devotee[]> {
    return await db.select().from(devotees)
      .where(eq(devotees.isActive, true))
      .orderBy(asc(devotees.name));
  }

  async updateDevotee(id: number, devotee: Partial<InsertDevotee>): Promise<Devotee> {
    const [updated] = await db.update(devotees)
      .set({
        ...devotee,
        updatedAt: new Date()
      })
      .where(eq(devotees.id, id))
      .returning();
    return updated;
  }

  async deleteDevotee(id: number): Promise<void> {
    await db.update(devotees)
      .set({ isActive: false })
      .where(eq(devotees.id, id));
  }

  async getDevoteesByGroup(group: string): Promise<Devotee[]> {
    return await db.select().from(devotees)
      .where(and(eq(devotees.devoteeGroup, group), eq(devotees.isActive, true)))
      .orderBy(asc(devotees.name));
  }

  async searchDevotees(query: string): Promise<Devotee[]> {
    return await db.select().from(devotees)
      .where(
        and(
          eq(devotees.isActive, true),
          or(
            ilike(devotees.name, `%${query}%`),
            ilike(devotees.email, `%${query}%`),
            ilike(devotees.mobileNumber, `%${query}%`)
          )
        )
      )
      .orderBy(asc(devotees.name));
  }

  async getDevoteesByUserId(userId: string): Promise<Devotee[]> {
    return await db.select().from(devotees)
      .where(and(eq(devotees.userId, userId), eq(devotees.isActive, true)))
      .orderBy(desc(devotees.createdAt));
  }

  // My Profile related methods
  async getSevaBookingsByDevoteeId(devoteeId: number): Promise<SevaBooking[]> {
    return await db.select().from(sevaBookings)
      .where(eq(sevaBookings.devoteeId, devoteeId))
      .orderBy(desc(sevaBookings.createdAt));
  }

  async getDonationsByDevoteeId(devoteeId: number): Promise<Donation[]> {
    return await db.select().from(donations)
      .where(eq(donations.devoteeId, devoteeId))
      .orderBy(desc(donations.createdAt));
  }

  // Devotee Achievements
  async createDevoteeAchievement(achievement: InsertDevoteeAchievement): Promise<DevoteeAchievement> {
    const [newAchievement] = await db.insert(devoteeAchievements).values(achievement).returning();
    return newAchievement;
  }

  async getDevoteeAchievementById(id: number): Promise<DevoteeAchievement | null> {
    const [achievement] = await db.select().from(devoteeAchievements).where(eq(devoteeAchievements.id, id));
    return achievement || null;
  }

  async getDevoteeAchievementsByDevoteeId(devoteeId: number): Promise<DevoteeAchievement[]> {
    return await db.select().from(devoteeAchievements)
      .where(eq(devoteeAchievements.devoteeId, devoteeId))
      .orderBy(desc(devoteeAchievements.awardedDate));
  }

  async updateDevoteeAchievement(id: number, achievement: Partial<InsertDevoteeAchievement>): Promise<DevoteeAchievement> {
    const [updated] = await db.update(devoteeAchievements)
      .set(achievement)
      .where(eq(devoteeAchievements.id, id))
      .returning();
    return updated;
  }

  async deleteDevoteeAchievement(id: number): Promise<void> {
    await db.delete(devoteeAchievements).where(eq(devoteeAchievements.id, id));
  }

  // Devotee Levels
  async createDevoteeLevel(level: InsertDevoteeLevel): Promise<DevoteeLevel> {
    const [newLevel] = await db.insert(devoteeLevels).values(level).returning();
    return newLevel;
  }

  async getDevoteeLevelById(id: number): Promise<DevoteeLevel | null> {
    const [level] = await db.select().from(devoteeLevels).where(eq(devoteeLevels.id, id));
    return level || null;
  }

  async getAllDevoteeLevels(): Promise<DevoteeLevel[]> {
    return await db.select().from(devoteeLevels).orderBy(asc(devoteeLevels.level));
  }

  async updateDevoteeLevel(id: number, level: Partial<InsertDevoteeLevel>): Promise<DevoteeLevel> {
    const [updated] = await db.update(devoteeLevels)
      .set(level)
      .where(eq(devoteeLevels.id, id))
      .returning();
    return updated;
  }

  async deleteDevoteeLevel(id: number): Promise<void> {
    await db.delete(devoteeLevels).where(eq(devoteeLevels.id, id));
  }

  // LiveStream Management (simplified implementations)
  async createLiveStreamSettings(settings: InsertLiveStreamSettings, adminId: number): Promise<LiveStreamSettings> {
    const [newSettings] = await db.insert(liveStreamSettings).values({
      ...settings,
      createdBy: adminId
    }).returning();
    return newSettings;
  }

  async getLiveStreamSettingsById(id: number): Promise<LiveStreamSettings | null> {
    const [settings] = await db.select().from(liveStreamSettings).where(eq(liveStreamSettings.id, id));
    return settings || null;
  }

  async getActiveLiveStreamSettings(): Promise<LiveStreamSettings | null> {
    const [settings] = await db.select().from(liveStreamSettings)
      .where(eq(liveStreamSettings.isActive, true))
      .limit(1);
    return settings || null;
  }

  async updateLiveStreamSettings(id: number, settings: Partial<InsertLiveStreamSettings>): Promise<LiveStreamSettings> {
    const [updated] = await db.update(liveStreamSettings)
      .set({
        ...settings,
        updatedAt: new Date()
      })
      .where(eq(liveStreamSettings.id, id))
      .returning();
    return updated;
  }

  async deleteLiveStreamSettings(id: number): Promise<void> {
    await db.delete(liveStreamSettings).where(eq(liveStreamSettings.id, id));
  }

  async createLiveStreamChannel(channel: InsertLiveStreamChannel): Promise<LiveStreamChannel> {
    const [newChannel] = await db.insert(liveStreamChannels).values(channel).returning();
    return newChannel;
  }

  async getLiveStreamChannelById(id: number): Promise<LiveStreamChannel | null> {
    const [channel] = await db.select().from(liveStreamChannels).where(eq(liveStreamChannels.id, id));
    return channel || null;
  }

  async getLiveStreamChannelsBySettings(settingsId: number): Promise<LiveStreamChannel[]> {
    return await db.select().from(liveStreamChannels)
      .where(eq(liveStreamChannels.settingsId, settingsId))
      .orderBy(asc(liveStreamChannels.name));
  }

  async updateLiveStreamChannel(id: number, channel: Partial<InsertLiveStreamChannel>): Promise<LiveStreamChannel> {
    const [updated] = await db.update(liveStreamChannels)
      .set(channel)
      .where(eq(liveStreamChannels.id, id))
      .returning();
    return updated;
  }

  async deleteLiveStreamChannel(id: number): Promise<void> {
    await db.delete(liveStreamChannels).where(eq(liveStreamChannels.id, id));
  }

  async createLiveStreamSchedule(schedule: InsertLiveStreamSchedule): Promise<LiveStreamSchedule> {
    const [newSchedule] = await db.insert(liveStreamSchedules).values(schedule).returning();
    return newSchedule;
  }

  async getLiveStreamScheduleById(id: number): Promise<LiveStreamSchedule | null> {
    const [schedule] = await db.select().from(liveStreamSchedules).where(eq(liveStreamSchedules.id, id));
    return schedule || null;
  }

  async getLiveStreamSchedulesBySettings(settingsId: number): Promise<LiveStreamSchedule[]> {
    return await db.select().from(liveStreamSchedules)
      .where(eq(liveStreamSchedules.settingsId, settingsId))
      .orderBy(asc(liveStreamSchedules.time));
  }

  async updateLiveStreamSchedule(id: number, schedule: Partial<InsertLiveStreamSchedule>): Promise<LiveStreamSchedule> {
    const [updated] = await db.update(liveStreamSchedules)
      .set(schedule)
      .where(eq(liveStreamSchedules.id, id))
      .returning();
    return updated;
  }

  async deleteLiveStreamSchedule(id: number): Promise<void> {
    await db.delete(liveStreamSchedules).where(eq(liveStreamSchedules.id, id));
  }

  async createLiveStreamDeity(deity: InsertLiveStreamDeity): Promise<LiveStreamDeity> {
    const [newDeity] = await db.insert(liveStreamDeities).values(deity).returning();
    return newDeity;
  }

  async getLiveStreamDeityById(id: number): Promise<LiveStreamDeity | null> {
    const [deity] = await db.select().from(liveStreamDeities).where(eq(liveStreamDeities.id, id));
    return deity || null;
  }

  async getLiveStreamDeitiesBySettings(settingsId: number): Promise<LiveStreamDeity[]> {
    return await db.select().from(liveStreamDeities)
      .where(eq(liveStreamDeities.settingsId, settingsId))
      .orderBy(asc(liveStreamDeities.name));
  }

  async updateLiveStreamDeity(id: number, deity: Partial<InsertLiveStreamDeity>): Promise<LiveStreamDeity> {
    const [updated] = await db.update(liveStreamDeities)
      .set(deity)
      .where(eq(liveStreamDeities.id, id))
      .returning();
    return updated;
  }

  async deleteLiveStreamDeity(id: number): Promise<void> {
    await db.delete(liveStreamDeities).where(eq(liveStreamDeities.id, id));
  }

  // Badge System Management (simplified implementations)
  async getAllBadgeTypes(): Promise<BadgeType[]> {
    return await db.select().from(badgeTypes).orderBy(asc(badgeTypes.name));
  }

  async createBadgeType(badgeType: InsertBadgeType): Promise<BadgeType> {
    const [newBadgeType] = await db.insert(badgeTypes).values(badgeType).returning();
    return newBadgeType;
  }

  async updateBadgeType(id: number, badgeType: Partial<InsertBadgeType>): Promise<BadgeType> {
    const [updated] = await db.update(badgeTypes)
      .set(badgeType)
      .where(eq(badgeTypes.id, id))
      .returning();
    return updated;
  }

  async deleteBadgeType(id: number): Promise<void> {
    await db.delete(badgeTypes).where(eq(badgeTypes.id, id));
  }

  async getBadgeTypeById(id: number): Promise<BadgeType | null> {
    const [badgeType] = await db.select().from(badgeTypes).where(eq(badgeTypes.id, id));
    return badgeType || null;
  }

  // Emergency Methods
  async resetDefaultAdminPassword(): Promise<AdminUser | null> {
    const admin = await this.getAdminByUsername("admin");
    if (!admin) return null;
    
    const hashedPassword = await bcrypt.hash("password", 10);
    const [updated] = await db.update(adminUsers)
      .set({ password: hashedPassword })
      .where(eq(adminUsers.id, admin.id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();