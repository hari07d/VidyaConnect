import * as bcrypt from "bcryptjs";
import { db } from "./db";
import { eq, sql, desc, asc, and } from "drizzle-orm";
import { heroImages, adminUsers, users, sevaGroups, sevaTypes, sevaItems, sevaBookings, gallery, videos, badgeTypes, devoteeBadges, badgeProgress, devotees, devoteeAchievements, devoteeLevels, welcomeScreenSettings, welcomeScreenQuotes } from "@shared/schema";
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

  type SevaGroup,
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
  // LiveStream types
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

  // Welcome Screen types
  type WelcomeScreenSettings,
  type WelcomeScreenQuote,
  type InsertWelcomeSettings,
  type InsertWelcomeQuote,

  // User Authentication types for Seva App
  type User,
  type InsertUser,
  type UserLogin,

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
  // Spiritual activity tracking types
  type SpiritualActivityType,
  type SpiritualActivity,
  type SpiritualActivityLog,
  type SpiritualMilestone,

  // Devotee types
  type Devotee,
  type DevoteeAchievement,
  type DevoteeLevel,
  type InsertDevotee,
  type InsertDevoteeAchievement,
  type InsertDevoteeLevel,

  // Missing spiritual activity types
  type InsertSpiritualActivityType,
  type InsertSpiritualActivity,
  type InsertSpiritualActivityLog,
  type InsertSpiritualMilestone,

  // Badge types
  type BadgeType,
  type DevoteeBadge,
  type BadgeProgress,
  type InsertBadgeType,
  type InsertDevoteeBadge,
  type InsertBadgeProgress,

} from "@shared/schema";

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



  // Seva Group Management
  createSevaGroup(group: InsertSevaGroup, adminId: number): Promise<SevaGroup>;
  getSevaGroupById(id: number): Promise<SevaGroup | null>;
  getAllSevaGroups(): Promise<SevaGroup[]>;
  updateSevaGroup(id: number, group: InsertSevaGroup): Promise<SevaGroup>;
  deleteSevaGroup(id: number): Promise<void>;

  // Seva Types Management
  createSevaType(sevaType: InsertSevaType, adminId: number): Promise<SevaType>;
  getSevaTypeById(id: number): Promise<SevaType | null>;
  getAllSevaTypes(): Promise<SevaType[]>;
  updateSevaType(id: number, sevaType: InsertSevaType): Promise<SevaType>;
  deleteSevaType(id: number): Promise<void>;
  toggleSevaTypeActive(id: number, isActive: boolean): Promise<SevaType>;

  // Seva Item Management
  createSevaItem(item: InsertSevaItem, adminId: number): Promise<SevaItem>;
  getSevaItemById(id: number): Promise<SevaItem | null>;
  getAllSevaItems(): Promise<SevaItem[]>;
  getSevaItemsByGroup(groupId: number): Promise<SevaItem[]>;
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

  // Staff Management Methods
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



  // Search Implementation Methods
  searchSchedules(searchTerm: string): Promise<Schedule[]>;
  searchPrograms(searchTerm: string): Promise<Program[]>;
  searchActivities(searchTerm: string): Promise<Activity[]>;
  searchEvents(searchTerm: string): Promise<Event[]>;

  // Spiritual Activity Tracking Management
  // Activity Types
  createSpiritualActivityType(type: InsertSpiritualActivityType, adminId: number): Promise<SpiritualActivityType>;
  getSpiritualActivityTypeById(id: number): Promise<SpiritualActivityType | null>;
  getAllSpiritualActivityTypes(): Promise<SpiritualActivityType[]>;
  updateSpiritualActivityType(id: number, type: Partial<InsertSpiritualActivityType>): Promise<SpiritualActivityType>;
  deleteSpiritualActivityType(id: number): Promise<void>;

  // Spiritual Activities
  createSpiritualActivity(activity: InsertSpiritualActivity): Promise<SpiritualActivity>;
  getSpiritualActivityById(id: number): Promise<SpiritualActivity | null>;

  updateSpiritualActivity(id: number, activity: Partial<InsertSpiritualActivity>): Promise<SpiritualActivity>;
  deleteSpiritualActivity(id: number): Promise<void>;

  // Activity Logs
  createSpiritualActivityLog(log: InsertSpiritualActivityLog): Promise<SpiritualActivityLog>;
  getSpiritualActivityLogById(id: number): Promise<SpiritualActivityLog | null>;
  getSpiritualActivityLogs(activityId: number): Promise<SpiritualActivityLog[]>;

  deleteSpiritualActivityLog(id: number): Promise<void>;

  // Spiritual Milestones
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
  // Settings
  createLiveStreamSettings(settings: InsertLiveStreamSettings, adminId: number): Promise<LiveStreamSettings>;
  getLiveStreamSettingsById(id: number): Promise<LiveStreamSettings | null>;
  getActiveLiveStreamSettings(): Promise<LiveStreamSettings | null>;
  updateLiveStreamSettings(id: number, settings: Partial<InsertLiveStreamSettings>): Promise<LiveStreamSettings>;
  deleteLiveStreamSettings(id: number): Promise<void>;

  // Channels
  createLiveStreamChannel(channel: InsertLiveStreamChannel): Promise<LiveStreamChannel>;
  getLiveStreamChannelById(id: number): Promise<LiveStreamChannel | null>;
  getLiveStreamChannelsBySettings(settingsId: number): Promise<LiveStreamChannel[]>;
  updateLiveStreamChannel(id: number, channel: Partial<InsertLiveStreamChannel>): Promise<LiveStreamChannel>;
  deleteLiveStreamChannel(id: number): Promise<void>;

  // Schedules
  createLiveStreamSchedule(schedule: InsertLiveStreamSchedule): Promise<LiveStreamSchedule>;
  getLiveStreamScheduleById(id: number): Promise<LiveStreamSchedule | null>;
  getLiveStreamSchedulesBySettings(settingsId: number): Promise<LiveStreamSchedule[]>;
  updateLiveStreamSchedule(id: number, schedule: Partial<InsertLiveStreamSchedule>): Promise<LiveStreamSchedule>;
  deleteLiveStreamSchedule(id: number): Promise<void>;

  // Deities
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



  // ==============================
  // EMERGENCY METHODS
  // ==============================
  resetDefaultAdminPassword(): Promise<AdminUser | null>;
}

export class MemStorage implements IStorage {
  // EMERGENCY: Made these public for direct access in emergency endpoints
  public admins: Map<number, AdminUser>;
  public users: Map<number, User>; // User authentication for seva app
  public attachedAssetsDir: string;
  public schedules: Map<number, Schedule>;
  public programs: Map<number, Program>;
  public activities: Map<number, Activity>;
  public messages: Map<number, ContactMessage>;
  public userPreferences: Map<string, UserPreference>;
  public userOnboarding: Map<string, UserOnboarding>;
  public journeyTracking: Map<string, JourneyTracking[]>;
  public personalizedContent: Map<string, PersonalizedContent[]>;
  public surveys: Map<number, FeedbackSurvey>;
  public questions: Map<number, SurveyQuestion[]>;
  public responses: Map<number, SurveyResponse[]>;
  public fitnessPrograms: Map<number, FitnessProgram>;
  public fitnessPreferences: Map<string, FitnessPreference>;
  public fitnessRecommendations: Map<string, FitnessRecommendation[]>;


  public sevaGroups: Map<number, SevaGroup>;
  public sevaTypes: Map<number, SevaType>;
  public sevaItems: Map<number, SevaItem>;
  public sevaBookings: Map<number, SevaBooking>;
  public donations: Map<number, Donation>;
  public projects: Map<number, Project>;
  public gallery: Map<number, GalleryItem>;
  public events: Map<number, Event>;
  public notifications: Map<number, Notification>;
  public calendarBlocks: Map<number, CalendarBlock>;
  public youtubeLinks: Map<number, YoutubeLink>;
  public heroImages: Map<number, HeroImage>;
  public staffUsers: Map<number, any>;

  // Spiritual Activity tracking maps
  public spiritualActivityTypes: Map<number, SpiritualActivityType>;
  public spiritualActivities: Map<number, SpiritualActivity>;
  public spiritualActivityLogs: Map<number, SpiritualActivityLog>;
  public spiritualMilestones: Map<number, SpiritualMilestone>;


  // LiveStream management maps
  public liveStreamSettings: Map<number, LiveStreamSettings>;
  public liveStreamChannels: Map<number, LiveStreamChannel>;
  public liveStreamSchedules: Map<number, LiveStreamSchedule>;
  public liveStreamDeities: Map<number, LiveStreamDeity>;

  // Missing devotee and video maps
  public devotees: Map<number, Devotee>;
  public devoteeAchievements: Map<number, DevoteeAchievement>;
  public devoteeLevels: Map<number, DevoteeLevel>;
  public videos: Map<number, VideoItem>;
  public badgeTypes: Map<number, any>;

  // EMERGENCY: Made this public for ID generation in emergency endpoints
  public currentIds: {
    admin: number;
    user: number; // User authentication for seva app
    schedule: number;
    program: number;
    activity: number;
    message: number;
    preference: number;
    journey: number;
    content: number;
    survey: number;
    question: number;
    response: number;
    fitnessProgram: number;
    fitnessPreference: number;
    fitnessRecommendation: number;

    sevaGroup: number;
    sevaType: number;
    sevaItem: number;
    sevaBooking: number;
    donation: number;
    project: number;
    galleryItem: number;
    event: number;
    notification: number;
    calendarBlock: number;
    youtubeLink: number;
    heroImage: number;
    staffUser: number;
    
    // Spiritual Activity tracking IDs
    spiritualActivity: number;
    spiritualActivityLog: number;
    spiritualMilestone: number;
    
    // LiveStream IDs
    liveStreamSettings: number;
    liveStreamChannel: number;
    liveStreamSchedule: number;
    liveStreamDeity: number;
    
    // Missing IDs
    devotee: number;
    devoteeAchievement: number;
    devoteeLevel: number;
    video: number;
    badgeType: number;
  };

  constructor() {
    this.attachedAssetsDir = path.join(process.cwd(), 'attached_assets');
    this.admins = new Map();
    this.users = new Map(); // User authentication for seva app
    this.schedules = new Map();
    this.programs = new Map();
    this.activities = new Map();
    this.messages = new Map();
    this.userPreferences = new Map();
    this.userOnboarding = new Map();
    this.journeyTracking = new Map();
    this.personalizedContent = new Map();
    this.surveys = new Map();
    this.questions = new Map();
    this.responses = new Map();
    this.fitnessPrograms = new Map();
    this.fitnessPreferences = new Map();
    this.fitnessRecommendations = new Map();


    this.sevaGroups = new Map();
    this.sevaTypes = new Map();
    this.sevaItems = new Map();
    this.sevaBookings = new Map();
    this.donations = new Map();
    this.projects = new Map();
    this.gallery = new Map();
    this.events = new Map();
    this.notifications = new Map();
    this.calendarBlocks = new Map();
    this.youtubeLinks = new Map();
    this.heroImages = new Map();
    this.staffUsers = new Map();

    // Initialize Spiritual Activity tracking maps
    this.spiritualActivityTypes = new Map();
    this.spiritualActivities = new Map();
    this.spiritualActivityLogs = new Map();
    this.spiritualMilestones = new Map();

    // Initialize devotee and video maps
    this.devotees = new Map();
    this.devoteeAchievements = new Map();
    this.devoteeLevels = new Map();
    this.videos = new Map();
    this.badgeTypes = new Map();

    // Initialize LiveStream maps
    this.liveStreamSettings = new Map();
    this.liveStreamChannels = new Map();
    this.liveStreamSchedules = new Map();
    this.liveStreamDeities = new Map();
    this.currentIds = {
      admin: 1,
      user: 1, // User authentication for seva app
      schedule: 1,
      program: 1,
      activity: 1,
      message: 1,
      preference: 1,
      journey: 1,
      content: 1,
      survey: 1,
      question: 1,
      response: 1,
      fitnessProgram: 1,
      fitnessPreference: 1,
      fitnessRecommendation: 1,


      sevaGroup: 1,
      sevaItem: 1,
      sevaBooking: 1,
      donation: 1,
      project: 1,
      galleryItem: 1,
      event: 1,
      notification: 1,
      calendarBlock: 1,
      youtubeLink: 1,
      heroImage: 1,
      staffUser: 1,
      // Spiritual Activity tracking IDs
      spiritualActivity: 1,
      spiritualActivityLog: 1,
      spiritualMilestone: 1,

      // LiveStream IDs
      liveStreamSettings: 1,
      liveStreamChannel: 1,
      liveStreamSchedule: 1,
      liveStreamDeity: 1,

      // Missing IDs
      devotee: 1,
      devoteeAchievement: 1,
      devoteeLevel: 1,
      video: 1,
      badgeType: 1
    };

    // Initialize with sample data
    this.initializeData();
  }

  private async initializeData() {
    // Create default admin with hashed password
    const defaultAdmin = {
      username: "admin",
      password: await bcrypt.hash("password", 10),
    };

    // Only create if no admin exists
    const existingAdmin = await this.getAdminByUsername(defaultAdmin.username);
    if (!existingAdmin) {
      await this.createAdmin(defaultAdmin);
    }

    // Sample schedules
    const sampleSchedules: InsertSchedule[] = [
      {
        title: "Morning Aarti",
        time: "6:00 AM",
        description: "Daily morning prayer and ritual",
      },
      {
        title: "Evening Aarti",
        time: "6:30 PM",
        description: "Evening prayer ceremony",
      },
      {
        title: "Weekly Bhajan",
        time: "4:00 PM",
        description: "Weekly devotional singing session",
      }
    ];

    for (const schedule of sampleSchedules) {
      await this.createSchedule(schedule, 1);
    }

    // Sample programs
    const samplePrograms: InsertProgram[] = [
      {
        name: "Vedic Studies",
        description: "In-depth study of Vedic texts and traditions",
        duration: "2 years",
        eligibility: "10+2 with Sanskrit background",
      },
      {
        name: "Sanskrit Language",
        description: "Comprehensive Sanskrit language program",
        duration: "1 year",
        eligibility: "Open to all",
      },
      {
        name: "Yoga Teacher Training",
        description: "Professional yoga instructor certification course",
        duration: "6 months",
        eligibility: "Basic yoga experience required",
      }
    ];

    for (const program of samplePrograms) {
      await this.createProgram(program, 1);
    }

    // Sample activities
    const sampleActivities: InsertActivity[] = [
      {
        title: "Community Food Distribution",
        description: "Weekly food distribution to the needy",
        date: "Every Sunday",
        impact: "Serving 200+ people weekly",
      },
      {
        title: "Yoga Workshop",
        description: "Free yoga classes for community",
        date: "Every Saturday",
        impact: "100+ regular participants",
      },
      {
        title: "Meditation Session",
        description: "Guided meditation and mindfulness practice",
        date: "Daily",
        impact: "Improved mental well-being",
      }
    ];

    for (const activity of sampleActivities) {
      await this.createActivity(activity, 1);
    }

    // Hero images are now managed through database and admin interface
    // No initialization of hero images here to prevent duplicates

    // Sample projects for donation system
    const sampleProjects: InsertProject[] = [
      {
        title: "Temple Renovation",
        description: "Major renovation of the main temple hall and surrounding areas to enhance the spiritual experience for devotees.",
        status: "active",
        startDate: "2025-01-15",
        endDate: "2025-12-31",
        images: ["/attached_assets/SVT1__23.12.17.jpg", "/attached_assets/SVT2__23.12.17.jpg"]
      },
      {
        title: "New Educational Wing",
        description: "Construction of a new educational wing with modern facilities for Vedic studies and Sanskrit language programs.",
        status: "active",
        startDate: "2025-03-01",
        endDate: "2026-06-30",
        images: ["/attached_assets/SVT3__23.12.17.jpg"]
      },
      {
        title: "Community Kitchen Expansion",
        description: "Expanding our Annadanam kitchen facilities to serve more devotees and community members.",
        status: "upcoming",
        startDate: "2025-07-01",
        endDate: null,
        images: ["/attached_assets/SVT4__23.12.17.jpg"]
      }
    ];

    for (const project of sampleProjects) {
      await this.createProject(project, 1);
    }

    // Sample seva groups (categories)
    const sampleSevaGroups: InsertSevaGroup[] = [
      {
        name: "Srikrishna Sannidhi",
        description: "Services dedicated to Lord Krishna",
        images: [],
        isEnabled: true,
      },
      {
        name: "Hanumatpet Sannidhi",
        description: "Services dedicated to Lord Hanuman",
        images: [],
        isEnabled: true,
      },
      {
        name: "Special Occasions",
        description: "Services for festivals and special occasions",
        images: [],
        isEnabled: true,
      }
    ];

    for (const group of sampleSevaGroups) {
      await this.createSevaGroup(group, 1);
    }

    // Sample seva items
    const sampleSevaItems: InsertSevaItem[] = [
      {
        name: "Rangapooje",
        groupId: 1,
        sevaType: "Pooja",
        amount: "500.00",
        sevaTime: "6:00 AM",
        instructions: "Daily morning worship offering to Lord Krishna"
      },
      {
        name: "Archana",
        groupId: 1,
        sevaType: "Archana",
        amount: "100.00",
        sevaTime: "7:00 AM",
        instructions: "Name-wise archana with flowers and prayers"
      },
      {
        name: "Abhisheka",
        groupId: 1,
        sevaType: "Abhisheka",
        amount: "1000.00",
        sevaTime: "8:00 AM",
        instructions: "Sacred bathing ritual with milk, honey, and holy water"
      },
      {
        name: "Hanuman Pooja",
        groupId: 2,
        sevaType: "Pooja",
        amount: "250.00",
        sevaTime: "6:30 AM",
        instructions: "Special worship dedicated to Lord Hanuman"
      },
      {
        name: "Ashtottara Archana",
        groupId: 2,
        sevaType: "Archana",
        amount: "150.00",
        sevaTime: "7:30 AM",
        instructions: "108 names archana for Lord Hanuman"
      },
      {
        name: "Birthday Celebrations",
        groupId: 3,
        sevaType: "Special",
        amount: "2000.00",
        sevaTime: "10:00 AM",
        instructions: "Special prayers and offerings for birthday celebrations"
      }
    ];

    for (const item of sampleSevaItems) {
      await this.createSevaItem(item, 1);
    }



    // Initialize LiveStream sample data
    const sampleLiveStreamSettings: InsertLiveStreamSettings = {
      title: "Temple Live Stream",
      description: "Experience temple events and daily rituals in real-time",
      headerTitle: "Sri Poornaprajna Vidyapeetha Live",
      headerSubtitle: "Daily Pooja, Events & Special Rituals",
      mainChannelUrl: "https://www.youtube.com/embed/DXzUeJU5lnQ",
      isActive: true
    };

    const liveStreamSettings = await this.createLiveStreamSettings(sampleLiveStreamSettings, 1);

    // Sample channels
    const sampleChannels: InsertLiveStreamChannel[] = [
      {
        settingsId: liveStreamSettings.id,
        name: "Main Temple Stream",
        url: "https://www.youtube.com/embed/DXzUeJU5lnQ",
        description: "Main temple live stream with daily ceremonies",
        icon: "video",
        color: "#FF5722",
        order: 1,
        isActive: true
      },
      {
        settingsId: liveStreamSettings.id,
        name: "PPVP Bangalore",
        url: "https://www.youtube.com/embed/DXzUeJU5lnQ",
        description: "Official PPVP Bangalore channel live stream",
        icon: "temple",
        color: "#2196F3",
        order: 2,
        isActive: true
      },
      {
        settingsId: liveStreamSettings.id,
        name: "VishweshaVani",
        url: "https://www.youtube.com/embed/DXzUeJU5lnQ",
        description: "VishweshaVani spiritual programs and discourses",
        icon: "users",
        color: "#4CAF50",
        order: 3,
        isActive: true
      }
    ];

    for (const channel of sampleChannels) {
      await this.createLiveStreamChannel(channel);
    }

    // Sample schedules
    const sampleLiveSchedules: InsertLiveStreamSchedule[] = [
      {
        settingsId: liveStreamSettings.id,
        title: "Morning Archana",
        time: "7:00 AM",
        description: "Daily morning rituals",
        type: "daily",
        order: 1
      },
      {
        settingsId: liveStreamSettings.id,
        title: "Evening Aarti",
        time: "6:30 PM",
        description: "Evening worship ceremony",
        type: "daily",
        order: 2
      },
      {
        settingsId: liveStreamSettings.id,
        title: "Weekly Special Pooja",
        time: "10:00 AM",
        description: "Special offerings every Monday",
        type: "weekly",
        order: 3
      }
    ];

    for (const schedule of sampleLiveSchedules) {
      await this.createLiveStreamSchedule(schedule);
    }

    // Sample deities
    const sampleDeities: InsertLiveStreamDeity[] = [
      {
        settingsId: liveStreamSettings.id,
        name: "Sri Krishna",
        imagePath: "/attached_assets/SVT1__23.12.17.jpg",
        description: "Lord Krishna is the presiding deity of the main temple",
        position: "right",
        order: 1,
        isActive: true
      },
      {
        settingsId: liveStreamSettings.id,
        name: "Sri Rama",
        imagePath: "/attached_assets/SVT2__23.12.17.jpg",
        description: "Lord Rama with Sita, Lakshmana and Hanuman",
        position: "left",
        order: 2,
        isActive: true
      }
    ];

    for (const deity of sampleDeities) {
      await this.createLiveStreamDeity(deity);
    }

    // Initialize Spiritual Activity Types and Levels
    const sampleActivityTypes: InsertSpiritualActivityType[] = [
      {
        name: "Japa",
        description: "Chanting of mantras using prayer beads",
        category: "chanting",
        pointsPerUnit: 10,
        unitType: "rounds",
        icon: "circle",
        isActive: true
      },
      {
        name: "Bhagavad Gita Study",
        description: "Reading and reflecting on Bhagavad Gita verses",
        category: "scripture",
        pointsPerUnit: 50,
        unitType: "chapters",
        icon: "book-open",
        isActive: true
      },
      {
        name: "Temple Visit",
        description: "Visit to the temple for darshan and worship",
        category: "worship",
        pointsPerUnit: 100,
        unitType: "visits",
        icon: "home",
        isActive: true
      },
      {
        name: "Seva",
        description: "Service to the temple or community",
        category: "service",
        pointsPerUnit: 150,
        unitType: "hours",
        icon: "heart",
        isActive: true
      },
      {
        name: "Fasting",
        description: "Observing fasts on sacred days",
        category: "discipline",
        pointsPerUnit: 200,
        unitType: "days",
        icon: "sunset",
        isActive: true
      }
    ];

    for (const activityType of sampleActivityTypes) {
      await this.createSpiritualActivityType(activityType, 1);
    }


  }

  // Admin user management
  async createAdmin(admin: InsertAdmin): Promise<AdminUser> {
    const id = this.currentIds.admin++;
    const now = new Date();
    const newAdmin: AdminUser = {
      id,
      username: admin.username,
      password: admin.password, // Expect password to be already hashed
      mobileNumber: admin.mobileNumber || null,
      createdAt: now,
    };
    this.admins.set(id, newAdmin);
    return newAdmin;
  }

  async getAdminByUsername(username: string): Promise<AdminUser | null> {
    const admin = Array.from(this.admins.values()).find(
      (admin) => admin.username === username
    );
    return admin || null;
  }

  async verifyAdmin(username: string, password: string) {
    try {
      console.log("Verifying admin credentials for:", username);
      const admin = await this.getAdminByUsername(username);

      if (!admin) {
        console.log("Admin not found:", username);
        return null;
      }

      console.log("Admin found, checking password...");
      console.log("Stored password hash starts with:", admin.password.substring(0, 10));
      console.log("Provided password:", password);

      // Check if password is already hashed correctly
      if (!admin.password.startsWith('$2')) {
        console.log("Password not properly hashed, updating...");
        const hashedPassword = await bcrypt.hash(password === "admin" ? "admin" : password, 10);
        admin.password = hashedPassword;
        console.log("Password hash updated");
      }

      const isValid = await bcrypt.compare(password, admin.password);
      console.log("Password comparison result:", isValid);

      if (!isValid) {
        console.log("Password verification failed");
        return null;
      }

      console.log("Admin verification successful");
      return admin;
    } catch (error) {
      console.error("Error verifying admin:", error);
      return null;
    }
  }

  async getAdminById(id: number): Promise<AdminUser | null> {
    return this.admins.get(id) || null;
  }

  async getAllAdminUsers(): Promise<AdminUser[]> {
    return Array.from(this.admins.values());
  }

  async deleteAdminUser(id: number) {
    this.admins.delete(id);
  }

  async resetDefaultAdminPassword() {
    try {
      const admin = await this.getAdminByUsername("admin");
      if (admin) {
        const newPasswordHash = await bcrypt.hash("password", 10);
        admin.password = newPasswordHash;
        this.admins.set(admin.id, admin);
        console.log("Default admin password reset to: password");
        return admin;
      }
      return null;
    } catch (error) {
      console.error("Error resetting admin password:", error);
      return null;
    }
  }

  // User Authentication for Seva App (separate from admin)
  async createUser(user: InsertUser): Promise<User> {
    const id = this.currentIds.user++;
    const now = new Date();
    const newUser: User = {
      id,
      email: user.email,
      password: user.password, // Expect password to be already hashed
      name: user.name,
      mobileNumber: user.mobileNumber || null,
      isEmailVerified: false,
      isActive: true,
      lastLogin: null,
      createdAt: now,
      updatedAt: now,
    };
    this.users.set(id, newUser);
    return newUser;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    console.log("Searching for user with email:", email);
    const users = Array.from(this.users.values());
    const user = users.find(u => u.email === email);
    console.log("Found user:", user ? { id: user.id, email: user.email, name: user.name } : null);
    return user || null;
  }

  async getUserByPhone(phone: string): Promise<User | null> {
    console.log("Searching for user with phone:", phone);
    const users = Array.from(this.users.values());
    const user = users.find(u => u.mobileNumber === phone);
    console.log("Found user:", user ? { id: user.id, mobileNumber: user.mobileNumber, name: user.name } : null);
    return user || null;
  }

  async getUserByIdentifier(identifier: string): Promise<User | null> {
    console.log("Searching for user with identifier:", identifier);
    const users = Array.from(this.users.values());
    // Check if identifier is an email or phone
    const user = users.find(u => u.email === identifier || u.mobileNumber === identifier);
    console.log("Found user:", user ? { id: user.id, email: user.email, mobileNumber: user.mobileNumber, name: user.name } : null);
    return user || null;
  }

  async getUserById(id: number): Promise<User | null> {
    return this.users.get(id) || null;
  }

  async verifyUser(email: string, password: string): Promise<User | null> {
    console.log("Verifying user with email:", email);
    const user = await this.getUserByEmail(email);
    if (!user) {
      console.log("User not found:", email);
      return null;
    }

    if (!user.isActive) {
      console.log("User account is inactive:", email);
      return null;
    }

    if (!user.password) {
      console.log("User has no password set");
      return null;
    }

    console.log("User found, checking password...");
    const isValid = await bcrypt.compare(password, user.password);
    console.log("Password comparison result:", isValid);

    if (!isValid) {
      console.log("Password verification failed");
      return null;
    }

    console.log("User verification successful");
    return user;
  }

  async verifyUserByIdentifier(identifier: string, password?: string): Promise<User | null> {
    console.log("Verifying user with identifier:", identifier);
    const user = await this.getUserByIdentifier(identifier);
    if (!user) {
      console.log("User not found:", identifier);
      return null;
    }

    if (!user.isActive) {
      console.log("User account is inactive:", identifier);
      return null;
    }

    // If password is provided, verify it
    if (password) {
      if (!user.password) {
        console.log("User has no password set");
        return null;
      }

      console.log("User found, checking password...");
      const isValid = await bcrypt.compare(password, user.password);
      console.log("Password comparison result:", isValid);

      if (!isValid) {
        console.log("Password verification failed");
        return null;
      }
    }

    console.log("User verification successful");
    return user;
  }

  async updateUserLastLogin(userId: number): Promise<void> {
    console.log("Updating last login for user:", userId);
    const user = this.users.get(userId);
    if (user) {
      user.lastLogin = new Date();
      user.updatedAt = new Date(); // Also update updatedAt
      this.users.set(userId, user);
      console.log("Last login updated for user:", userId);
    }
  }

  // Password Reset Methods
  async setUserResetToken(userId: number, token: string, expiry: Date): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      (user as any).resetToken = token;
      (user as any).resetTokenExpiry = expiry.toISOString();
      this.users.set(userId, user);
    }
  }

  async getUserByResetToken(token: string): Promise<any | null> {
    const now = new Date();
    for (const user of this.users.values()) {
      const userWithToken = user as any;
      if (userWithToken.resetToken === token) {
        const expiry = new Date(userWithToken.resetTokenExpiry);
        if (expiry > now) {
          return user;
        }
      }
    }
    return null;
  }

  async updateUserPassword(userId: number, hashedPassword: string): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.password = hashedPassword;
      this.users.set(userId, user);
    }
  }

  async clearUserResetToken(userId: number): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      delete (user as any).resetToken;
      delete (user as any).resetTokenExpiry;
      this.users.set(userId, user);
    }
  }


  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User> {
    const existing = this.users.get(id);
    if (!existing) throw new Error("User not found");

    const updated: User = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.users.set(id, updated);
    return updated;
  }

  async deleteUser(id: number): Promise<void> {
    if (!this.users.has(id)) throw new Error("User not found");
    this.users.delete(id);
  }

  // Content management
  async getAllSchedules(): Promise<Schedule[]> {
    return Array.from(this.schedules.values());
  }

  async createSchedule(
    schedule: InsertSchedule,
    adminId: number
  ): Promise<Schedule> {
    const id = this.currentIds.schedule++;
    const now = new Date();
    const newSchedule: Schedule = {
      ...schedule,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.schedules.set(id, newSchedule);
    return newSchedule;
  }

  async updateSchedule(id: number, schedule: InsertSchedule): Promise<Schedule> {
    const existing = this.schedules.get(id);
    if (!existing) throw new Error("Schedule not found");
    const updated: Schedule = {
      ...existing,
      ...schedule,
      updatedAt: new Date(),
    };
    this.schedules.set(id, updated);
    return updated;
  }

  async deleteSchedule(id: number): Promise<void> {
    if (!this.schedules.has(id)) throw new Error("Schedule not found");
    this.schedules.delete(id);
  }

  async getAllPrograms(): Promise<Program[]> {
    return Array.from(this.programs.values());
  }

  async createProgram(program: InsertProgram, adminId: number): Promise<Program> {
    const id = this.currentIds.program++;
    const now = new Date();
    const newProgram: Program = {
      ...program,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.programs.set(id, newProgram);
    return newProgram;
  }

  async updateProgram(id: number, program: InsertProgram): Promise<Program> {
    const existing = this.programs.get(id);
    if (!existing) throw new Error("Program not found");
    const updated: Program = {
      ...existing,
      ...program,
      updatedAt: new Date(),
    };
    this.programs.set(id, updated);
    return updated;
  }

  async deleteProgram(id: number): Promise<void> {
    if (!this.programs.has(id)) throw new Error("Program not found");
    this.programs.delete(id);
  }

  async getAllActivities(): Promise<Activity[]> {
    return Array.from(this.activities.values());
  }

  async createActivity(
    activity: InsertActivity,
    adminId: number
  ): Promise<Activity> {
    const id = this.currentIds.activity++;
    const now = new Date();
    const newActivity: Activity = {
      ...activity,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.activities.set(id, newActivity);
    return newActivity;
  }

  async updateActivity(id: number, activity: InsertActivity): Promise<Activity> {
    const existing = this.activities.get(id);
    if (!existing) throw new Error("Activity not found");
    const updated: Activity = {
      ...existing,
      ...activity,
      updatedAt: new Date(),
    };
    this.activities.set(id, updated);
    return updated;
  }

  async deleteActivity(id: number): Promise<void> {
    if (!this.activities.has(id)) throw new Error("Activity not found");
    this.activities.delete(id);
  }

  // Contact form
  async createContactMessage(message: InsertContact): Promise<ContactMessage> {
    const id = this.currentIds.message++;
    const newMessage: ContactMessage = {
      ...message,
      id,
      createdAt: new Date(),
    };
    this.messages.set(id, newMessage);
    return newMessage;
  }

  // User Journey Management Methods
  async getUserPreferences(userId: string): Promise<UserPreference | null> {
    return this.userPreferences.get(userId) || null;
  }

  async updateUserPreferences(userId: string, preferences: any): Promise<UserPreference> {
    const id = this.currentIds.preference++;
    const now = new Date();
    const userPreference: UserPreference = {
      id,
      userId,
      preferences,
      createdAt: now,
      updatedAt: now,
    };
    this.userPreferences.set(userId, userPreference);
    return userPreference;
  }

  async getPersonalizedContent(userId: string): Promise<PersonalizedContent[]> {
    return this.personalizedContent.get(userId) || [];
  }

  async trackUserJourney(userId: string, type: string, data: any): Promise<void> {
    const id = this.currentIds.journey++;
    const journey: JourneyTracking = {
      id,
      userId,
      pageVisited: data.page || '',
      timeSpent: data.timeSpent || 0,
      interactionType: type,
      timestamp: new Date(),
    };

    const userJourneys = this.journeyTracking.get(userId) || [];
    userJourneys.push(journey);
    this.journeyTracking.set(userId, userJourneys);
  }

  // User Onboarding Methods
  async getUserOnboarding(userId: string): Promise<UserOnboarding | null> {
    return this.userOnboarding.get(userId) || null;
  }

  async createUserOnboarding(userId: string, data: InsertOnboarding): Promise<UserOnboarding> {
    const now = new Date();
    const newOnboarding: UserOnboarding = {
      id: 0, // Auto-incremented in real DB
      userId,
      completedSteps: data.completedSteps || [],
      currentStep: data.currentStep || 'welcome',
      isCompleted: data.isCompleted || false,
      preferences: data.preferences || {},
      lastActivity: now,
      createdAt: now,
      updatedAt: now,
    };

    this.userOnboarding.set(userId, newOnboarding);
    return newOnboarding;
  }

  async updateUserOnboarding(userId: string, data: Partial<InsertOnboarding>): Promise<UserOnboarding> {
    const existing = this.userOnboarding.get(userId);
    if (!existing) {
      throw new Error('User onboarding not found');
    }

    const now = new Date();
    const updated: UserOnboarding = {
      ...existing,
      ...(data.completedSteps !== undefined && { completedSteps: data.completedSteps }),
      ...(data.currentStep !== undefined && { currentStep: data.currentStep }),
      ...(data.isCompleted !== undefined && { isCompleted: data.isCompleted }),
      ...(data.preferences !== undefined && { preferences: data.preferences }),
      lastActivity: now,
      updatedAt: now,
    };

    this.userOnboarding.set(userId, updated);
    return updated;
  }

  async completeUserOnboarding(userId: string): Promise<UserOnboarding> {
    const existing = this.userOnboarding.get(userId);
    if (!existing) {
      throw new Error('User onboarding not found');
    }

    const now = new Date();
    const completed: UserOnboarding = {
      ...existing,
      isCompleted: true,
      lastActivity: now,
      updatedAt: now,
    };

    this.userOnboarding.set(userId, completed);
    return completed;
  }

  // Feedback Survey Methods
  async createSurvey(survey: InsertSurvey, adminId: number): Promise<FeedbackSurvey> {
    const id = this.currentIds.survey++;
    const now = new Date();
    const newSurvey: FeedbackSurvey = {
      ...survey,
      id,
      isActive: survey.isActive ?? true,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.surveys.set(id, newSurvey);
    return newSurvey;
  }

  async getSurvey(id: number): Promise<FeedbackSurvey | null> {
    return this.surveys.get(id) || null;
  }

  async getActiveSurveys(): Promise<FeedbackSurvey[]> {
    return Array.from(this.surveys.values()).filter(survey => survey.isActive);
  }

  async getSurveyQuestions(surveyId: number): Promise<SurveyQuestion[]> {
    return this.questions.get(surveyId) || [];
  }

  async createSurveyQuestion(question: InsertQuestion): Promise<SurveyQuestion> {
    const id = this.currentIds.question++;
    const newQuestion: SurveyQuestion = {
      ...question,
      id,
      options: question.options ?? null,
      required: question.required ?? true,
      surveyId: question.surveyId ?? 0,
    };

    const surveyQuestions = this.questions.get(question.surveyId) || [];
    surveyQuestions.push(newQuestion);
    this.questions.set(question.surveyId, surveyQuestions);

    return newQuestion;
  }

  async submitSurveyResponse(response: InsertResponse): Promise<SurveyResponse> {
    const id = this.currentIds.response++;
    const now = new Date();
    const newResponse: SurveyResponse = {
      ...response,
      id,
      surveyId: response.surveyId ?? 0,
      questionId: response.questionId ?? 0,
      createdAt: now,
    };

    const surveyResponses = this.responses.get(response.surveyId) || [];
    surveyResponses.push(newResponse);
    this.responses.set(response.surveyId, surveyResponses);

    return newResponse;
  }

  async getSurveyResponses(surveyId: number): Promise<SurveyResponse[]> {
    return this.responses.get(surveyId) || [];
  }


  // Fitness Program Management
  async getAllFitnessPrograms(): Promise<FitnessProgram[]> {
    return Array.from(this.fitnessPrograms.values());
  }

  async getFitnessProgram(id: number): Promise<FitnessProgram | null> {
    return this.fitnessPrograms.get(id) || null;
  }

  async createFitnessProgram(program: InsertFitnessProgram, adminId: number): Promise<FitnessProgram> {
    const id = this.currentIds.fitnessProgram++;
    const now = new Date();
    const newProgram: FitnessProgram = {
      ...program,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.fitnessPrograms.set(id, newProgram);
    return newProgram;
  }

  async updateFitnessProgram(id: number, program: InsertFitnessProgram): Promise<FitnessProgram> {
    const existing = this.fitnessPrograms.get(id);
    if (!existing) throw new Error("Fitness program not found");
    const updated: FitnessProgram = {
      ...existing,
      ...program,
      updatedAt: new Date(),
    };
    this.fitnessPrograms.set(id, updated);
    return updated;
  }

  async deleteFitnessProgram(id: number): Promise<void> {
    if (!this.fitnessPrograms.has(id)) throw new Error("Fitness program not found");
    this.fitnessPrograms.delete(id);
  }

  // Fitness Preferences
  async getFitnessPreferences(userId: string): Promise<FitnessPreference | null> {
    return this.fitnessPreferences.get(userId) || null;
  }

  async updateFitnessPreferences(userId: string, preferences: InsertFitnessPreference): Promise<FitnessPreference> {
    const id = this.currentIds.fitnessPreference++;
    const now = new Date();
    const userPreference: FitnessPreference = {
      ...preferences,
      id,
      userId,
      createdAt: now,
      updatedAt: now,
    };
    this.fitnessPreferences.set(userId, userPreference);
    return userPreference;
  }

  // Fitness Recommendations
  async getFitnessRecommendations(userId: string): Promise<FitnessRecommendation[]> {
    return this.fitnessRecommendations.get(userId) || [];
  }

  async generateFitnessRecommendations(userId: string): Promise<FitnessRecommendation[]> {
    const preferences = await this.getFitnessPreferences(userId);
    if (!preferences) return [];

    const allPrograms = await this.getAllFitnessPrograms();
    const recommendations: FitnessRecommendation[] = [];

    for (const program of allPrograms) {
      // Simple matching algorithm
      let score = 0;

      // Match difficulty level
      if (program.difficulty === preferences.fitnessLevel) score += 30;

      // Match category preferences
      const preferredCategories = preferences.preferredCategories as string[];
      if (preferredCategories.includes(program.category)) score += 30;

      // If score is above threshold, add to recommendations
      if (score >= 30) {
        const recommendation: FitnessRecommendation = {
          id: this.currentIds.fitnessRecommendation++,
          userId,
          programId: program.id,
          matchScore: score,
          createdAt: new Date(),
        };
        recommendations.push(recommendation);
      }
    }

    // Sort by match score and store
    recommendations.sort((a, b) => b.matchScore - a.matchScore);
    this.fitnessRecommendations.set(userId, recommendations);

    return recommendations;
  }



  // Seva Group Management
  async createSevaGroup(group: InsertSevaGroup, adminId: number): Promise<SevaGroup> {
    try {
      if (!group.name || !group.description) {
        throw new Error("Name and description are required");
      }

      const id = this.currentIds.sevaGroup++;
      const now = new Date().toISOString();

      // Ensure images is an array
      const images = Array.isArray(group.images) ? group.images : [];

      const newGroup: SevaGroup = {
        id,
        name: group.name,
        description: group.description,
        images: images,
        createdAt: now,
        updatedAt: now,
        createdBy: adminId,
      };

      this.sevaGroups.set(id, newGroup);
      return newGroup;
    } catch (error) {
      console.error("Error in createSevaGroup:", error);
      throw error; // Propagate the error to be handled by the route
    }
  }

  async getSevaGroupById(id: number): Promise<SevaGroup | null> {
    return this.sevaGroups.get(id) || null;
  }

  async getAllSevaGroups(): Promise<SevaGroup[]> {
    return Array.from(this.sevaGroups.values());
  }

  async updateSevaGroup(id: number, group: InsertSevaGroup): Promise<SevaGroup> {
    const existing = this.sevaGroups.get(id);
    if (!existing) throw new Error("Seva group not found");

    console.log("Updating seva group:", existing);
    console.log("Update data:", group);

    // Explicitly handle the isEnabled property to ensure it's updated correctly
    const updated: SevaGroup = {
      ...existing,
      ...group,
      isEnabled: group.isEnabled !== undefined ? group.isEnabled : existing.isEnabled,
      updatedAt: new Date(),
    };

    console.log("Final updated group:", updated);

    this.sevaGroups.set(id, updated);
    return updated;
  }

  async deleteSevaGroup(id: number): Promise<void> {
    if (!this.sevaGroups.has(id)) throw new Error("Seva group not found");
    this.sevaGroups.delete(id);
  }

  // Seva Item Management
  async createSevaItem(item: InsertSevaItem, adminId: number): Promise<SevaItem> {
    const id = this.currentIds.sevaItem++;
    const now = new Date();
    const newItem: SevaItem = {
      ...item,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.sevaItems.set(id, newItem);
    return newItem;
  }

  async getSevaItemById(id: number): Promise<SevaItem | null> {
    return this.sevaItems.get(id) || null;
  }

  async getAllSevaItems(): Promise<SevaItem[]> {
    return Array.from(this.sevaItems.values());
  }

  async getSevaItemsByGroup(groupId: number): Promise<SevaItem[]> {
    return Array.from(this.sevaItems.values()).filter(item => item.groupId === groupId);
  }

  async updateSevaItem(id: number, item: InsertSevaItem): Promise<SevaItem> {
    const existing = this.sevaItems.get(id);
    if (!existing) throw new Error("Seva item not found");
    const updated: SevaItem = {
      ...existing,
      ...item,
      updatedAt: new Date(),
    };
    this.sevaItems.set(id, updated);
    return updated;
  }

  async deleteSevaItem(id: number): Promise<void> {
    if (!this.sevaItems.has(id)) throw new Error("Seva item not found");
    this.sevaItems.delete(id);
  }

  // Seva Booking Management
  async createSevaBooking(booking: InsertSevaBooking): Promise<SevaBooking> {
    const id = this.currentIds.sevaBooking++;
    const now = new Date();
    const newBooking: SevaBooking = {
      ...booking,
      id,
      status: booking.status || 'pending',
      devoteeId: booking.devoteeId ?? 0,
      sevaItemId: booking.sevaItemId ?? 0,
      transactionId: booking.transactionId ?? null,
      createdAt: now,
      updatedAt: now,
    };
    this.sevaBookings.set(id, newBooking);
    return newBooking;
  }

  async getSevaBookingById(id: number): Promise<SevaBooking | null> {
    return this.sevaBookings.get(id) || null;
  }

  async getAllSevaBookings(): Promise<SevaBooking[]> {
    return Array.from(this.sevaBookings.values());
  }

  async getSevaBookingsByDevoteeId(devoteeId: number): Promise<SevaBooking[]> {
    return Array.from(this.sevaBookings.values()).filter(
      booking => booking.devoteeId === devoteeId
    );
  }



  async updateSevaBooking(id: number, booking: InsertSevaBooking): Promise<SevaBooking> {
    const existing = this.sevaBookings.get(id);
    if (!existing) throw new Error("Seva booking not found");
    const updated: SevaBooking = {
      ...existing,
      ...booking,
      updatedAt: new Date(),
    };
    this.sevaBookings.set(id, updated);
    return updated;
  }

  async deleteSevaBooking(id: number): Promise<void> {
    if (!this.sevaBookings.has(id)) throw new Error("Seva booking not found");
    this.sevaBookings.delete(id);
  }

  // Donation Management
  async createDonation(donation: InsertDonation): Promise<Donation> {
    const id = this.currentIds.donation++;
    const now = new Date();
    const newDonation: Donation = {
      ...donation,
      id,
      status: donation.status || 'completed',
      category: donation.category || 'general',
      isRecurring: donation.isRecurring || false,
      taxBenefits: donation.taxBenefits || false,
      createdAt: now,
      updatedAt: now,
    };
    this.donations.set(id, newDonation);
    return newDonation;
  }

  async getDonationById(id: number): Promise<Donation | null> {
    return this.donations.get(id) || null;
  }

  async getAllDonations(): Promise<Donation[]> {
    return Array.from(this.donations.values());
  }

  async getDonationsByDevoteeId(devoteeId: number): Promise<Donation[]> {
    return Array.from(this.donations.values()).filter(
      donation => donation.devoteeId === devoteeId
    );
  }



  async updateDonation(id: number, donation: Partial<InsertDonation>): Promise<Donation> {
    const existing = this.donations.get(id);
    if (!existing) throw new Error("Donation not found");
    const updated: Donation = {
      ...existing,
      ...donation,
      updatedAt: new Date(),
    };
    this.donations.set(id, updated);
    return updated;
  }

  async deleteDonation(id: number): Promise<void> {
    if (!this.donations.has(id)) throw new Error("Donation not found");
    this.donations.delete(id);
  }

  async updateDonationStripeInfo(id: number, stripeInfo: {
    stripePaymentIntentId?: string,
    stripeCustomerId?: string,
    stripeSubscriptionId?: string,
    status?: string,
    receiptUrl?: string
  }): Promise<Donation> {
    const existing = this.donations.get(id);
    if (!existing) throw new Error("Donation not found");
    const updated: Donation = {
      ...existing,
      ...stripeInfo,
      updatedAt: new Date(),
    };
    this.donations.set(id, updated);
    return updated;
  }

  async getDonationByStripePaymentIntent(paymentIntentId: string): Promise<Donation | null> {
    const donations = Array.from(this.donations.values());
    return donations.find(d => d.stripePaymentIntentId === paymentIntentId) || null;
  }

  async getDonationsByCategory(category: string): Promise<Donation[]> {
    return Array.from(this.donations.values()).filter(donation => donation.category === category);
  }

  async getDonationsByDateRange(startDate: Date, endDate: Date): Promise<Donation[]> {
    return Array.from(this.donations.values()).filter(donation => {
      const donationDate = new Date(donation.date);
      return donationDate >= startDate && donationDate <= endDate;
    });
  }

  async getDonationsByStatus(status: string): Promise<Donation[]> {
    return Array.from(this.donations.values()).filter(donation => donation.status === status);
  }

  async getRecurringDonations(): Promise<Donation[]> {
    return Array.from(this.donations.values()).filter(donation => donation.isRecurring === true);
  }

  // Project Management
  async createProject(project: InsertProject, adminId: number): Promise<Project> {
    const id = this.currentIds.project++;
    const now = new Date();
    const newProject: Project = {
      ...project,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.projects.set(id, newProject);
    return newProject;
  }

  async getProjectById(id: number): Promise<Project | null> {
    return this.projects.get(id) || null;
  }

  async getAllProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async updateProject(id: number, project: InsertProject): Promise<Project> {
    const existing = this.projects.get(id);
    if (!existing) throw new Error("Project not found");
    const updated: Project = {
      ...existing,
      ...project,
      updatedAt: new Date(),
    };
    this.projects.set(id, updated);
    return updated;
  }

  async deleteProject(id: number): Promise<void> {
    if (!this.projects.has(id)) throw new Error("Project not found");
    this.projects.delete(id);
  }

  // Gallery Management
  async createGalleryItem(item: InsertGalleryItem, adminId: number): Promise<GalleryItem> {
    const id = this.currentIds.galleryItem++;
    const now = new Date();
    const newItem: GalleryItem = {
      ...item,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.gallery.set(id, newItem);
    return newItem;
  }

  async getGalleryItemById(id: number): Promise<GalleryItem | null> {
    return this.gallery.get(id) || null;
  }

  async getAllGalleryItems(): Promise<GalleryItem[]> {
    return Array.from(this.gallery.values());
  }

  async deleteGalleryItem(id: number): Promise<void> {
    if (!this.gallery.has(id)) throw new Error("Gallery item not found");
    this.gallery.delete(id);
  }

  // Event Management
  async createEvent(event: InsertEvent, adminId: number): Promise<Event> {
    const id = this.currentIds.event++;
    const now = new Date();
    const newEvent: Event = {
      ...event,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.events.set(id, newEvent);
    return newEvent;
  }

  async getEventById(id: number): Promise<Event | null> {
    return this.events.get(id) || null;
  }

  async getAllEvents(): Promise<Event[]> {
    return Array.from(this.events.values());
  }

  async updateEvent(id: number, event: InsertEvent): Promise<Event> {
    const existing = this.events.get(id);
    if (!existing) throw new Error("Event not found");
    const updated: Event = {
      ...existing,
      ...event,
      updatedAt: new Date(),
    };
    this.events.set(id, updated);
    return updated;
  }

  async deleteEvent(id: number): Promise<void> {
    if (!this.events.has(id)) throw new Error("Event not found");
    this.events.delete(id);
  }

  // Notification Management
  async createNotification(notification: InsertNotification, adminId: number): Promise<Notification> {
    const id = this.currentIds.notification++;
    const now = new Date();
    const newNotification: Notification = {
      ...notification,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.notifications.set(id, newNotification);
    return newNotification;
  }

  // Direct notification creation method that bypasses schema validation
  async createNotificationDirect(notification: any): Promise<Notification> {
    // Use provided ID or generate a new one
    const id = notification.id || this.currentIds.notification++;

    // Create a notification with required fields
    const newNotification = {
      id,
      title: notification.title || "Temple Notification",
      message: notification.message || "Important temple notification",
      type: notification.type || "general",
      status: notification.status || "active",
      validFrom: notification.validFrom || new Date(),
      validUntil: notification.validUntil || null,
      createdAt: notification.createdAt || new Date(),
      createdBy: notification.createdBy || 1,
    };

    console.log("Creating direct notification:", newNotification);

    // Store in the notifications map
    this.notifications.set(id, newNotification);

    return newNotification;
  }

  async getNotificationById(id: number): Promise<Notification | null> {
    return this.notifications.get(id) || null;
  }

  async getAllNotifications(): Promise<Notification[]> {
    return Array.from(this.notifications.values());
  }

  async getActiveNotifications(): Promise<Notification[]> {
    const now = new Date();
    const allNotifications = Array.from(this.notifications.values());

    console.log("All notifications in storage:", allNotifications);
    console.log("Total notification count:", allNotifications.length);
    console.log("Current date for comparison:", now);

    // More verbose debugging during filtering
    const activeNotifications = allNotifications.filter(notification => {
      // Convert any string dates to Date objects for proper comparison
      const validFromDate = notification.validFrom instanceof Date
        ? notification.validFrom
        : new Date(notification.validFrom);

      const validUntilDate = notification.validUntil
        ? (notification.validUntil instanceof Date ? notification.validUntil : new Date(notification.validUntil))
        : null;

      const isActive = notification.status === 'active';
      const isAfterStart = validFromDate <= now;
      const isBeforeEnd = !validUntilDate || validUntilDate >= now;

      console.log(`Notification ${notification.id} (${notification.title}):`);
      console.log(`  - Status: ${notification.status} (is active: ${isActive})`);
      console.log(`  - Valid from: ${validFromDate} (is after start: ${isAfterStart})`);
      console.log(`  - Valid until: ${validUntilDate} (is before end: ${isBeforeEnd})`);
      console.log(`  - Should show: ${isActive && isAfterStart && isBeforeEnd}`);

      return isActive && isAfterStart && isBeforeEnd;
    });

    console.log("Active notifications:", activeNotifications);
    console.log("Active notifications count:", activeNotifications.length);
    return activeNotifications;
  }

  async updateNotification(id: number, notification: InsertNotification): Promise<Notification> {
    const existing = this.notifications.get(id);
    if (!existing) throw new Error("Notification not found");
    const updated: Notification = {
      ...existing,
      ...notification,
      updatedAt: new Date(),
    };
    this.notifications.set(id, updated);
    return updated;
  }

  async deleteNotification(id: number): Promise<void> {
    if (!this.notifications.has(id)) throw new Error("Notification not found");
    this.notifications.delete(id);
  }

  // Calendar Block Management
  async createCalendarBlock(block: InsertCalendarBlock, adminId: number): Promise<CalendarBlock> {
    const id = this.currentIds.calendarBlock++;
    const now = new Date();
    const newBlock: CalendarBlock = {
      ...block,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.calendarBlocks.set(id, newBlock);
    return newBlock;
  }

  async getCalendarBlockById(id: number): Promise<CalendarBlock | null> {
    return this.calendarBlocks.get(id) || null;
  }

  async getAllCalendarBlocks(): Promise<CalendarBlock[]> {
    return Array.from(this.calendarBlocks.values());
  }

  async getCalendarBlocksByDate(date: Date): Promise<CalendarBlock[]> {
    return Array.from(this.calendarBlocks.values()).filter(block => block.date.toDateString() === date.toDateString());
  }

  async deleteCalendarBlock(id: number): Promise<void> {
    if (!this.calendarBlocks.has(id)) throw new Error("Calendar block not found");
    this.calendarBlocks.delete(id);
  }

  // YouTube Link Management
  async createYoutubeLink(link: InsertYoutubeLink, adminId: number): Promise<YoutubeLink> {
    const id = this.currentIds.youtubeLink++;
    const now = new Date();
    const newLink: YoutubeLink = {
      ...link,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId,
    };
    this.youtubeLinks.set(id, newLink);
    return newLink;
  }

  async getYoutubeLinkById(id: number): Promise<YoutubeLink | null> {
    return this.youtubeLinks.get(id) || null;
  }

  async getAllYoutubeLinks(): Promise<YoutubeLink[]> {
    return Array.from(this.youtubeLinks.values());
  }

  async deleteYoutubeLink(id: number): Promise<void> {
    if (!this.youtubeLinks.has(id)) throw new Error("YouTube link not found");
    this.youtubeLinks.delete(id);
  }

  // Staff Management Methods
  async createStaffUser(staff: {
    username: string;
    password: string;
    role: string;
    department: string;
    name: string;
    email: string;
  }): Promise<any> {
    const id = this.currentIds.staffUser++;
    const now = new Date();
    const newStaff = {
      id,
      ...staff,
      createdAt: now,
      updatedAt: now,
    };
    this.staffUsers.set(id, newStaff);
    return newStaff;
  }

  async getStaffUserById(id: number): Promise<any | null> {
    return this.staffUsers.get(id) || null;
  }

  async getStaffUserByUsername(username: string): Promise<any | null> {
    return Array.from(this.staffUsers.values()).find(
      (staff) => staff.username === username
    ) || null;
  }

  async getAllStaffUsers(): Promise<any[]> {
    return Array.from(this.staffUsers.values());
  }

  async updateStaffUser(id: number, data: Partial<any>): Promise<any> {
    const existing = await this.getStaffUserById(id);
    if (!existing) throw new Error("Staff user not found");
    const updated = {
      ...existing,
      ...data,
      updatedAt: new Date(),
    };
    this.staffUsers.set(id, updated);
    return updated;
  }

  async deleteStaffUser(id: number): Promise<void> {
    if (!this.staffUsers.has(id)) throw new Error("Staff user not found");
    this.staffUsers.delete(id);
  }

  // Search Implementation Methods
  async searchSchedules(searchTerm: string): Promise<Schedule[]> {
    const term = searchTerm.toLowerCase().trim();
    return Array.from(this.schedules.values()).filter(schedule => {
      const title = schedule.title?.toLowerCase() || '';
      const description = schedule.description?.toLowerCase() || '';
      const time = schedule.time?.toLowerCase() || '';
      return title.includes(term) || description.includes(term) || time.includes(term);
    });
  }

  async searchPrograms(searchTerm: string): Promise<Program[]> {
    const term = searchTerm.toLowerCase().trim();
    return Array.from(this.programs.values()).filter(program => {
      const name = program.name?.toLowerCase() || '';
      const description = program.description?.toLowerCase() || '';
      const eligibility = program.eligibility?.toLowerCase() || '';
      const duration = program.duration?.toLowerCase() || '';
      return name.includes(term) || description.includes(term) ||
             eligibility.includes(term) || duration.includes(term);
    });
  }

  async searchActivities(searchTerm: string): Promise<Activity[]> {
    const term = searchTerm.toLowerCase().trim();
    return Array.from(this.activities.values()).filter(activity => {
      const title = activity.title?.toLowerCase() || '';
      const description = activity.description?.toLowerCase() || '';
      const date = activity.date?.toLowerCase() || '';
      const impact = activity.impact?.toLowerCase() || '';
      return title.includes(term) || description.includes(term) ||
             date.includes(term) || impact.includes(term);
    });
  }

  async searchEvents(searchTerm: string): Promise<Event[]> {
    const term = searchTerm.toLowerCase().trim();
    return Array.from(this.events.values()).filter(event => {
      const title = event.title?.toLowerCase() || '';
      const description = event.description?.toLowerCase() || '';
      const date = event.date?.toLowerCase() || '';
      return title.includes(term) || description.includes(term) || date.includes(term);
    });
  }

  // Hero Image Management - Using Database for persistence
  async createHeroImage(image: InsertHeroImage, adminId: number): Promise<HeroImage> {
    // Validate that we're not storing blob URLs
    if (image.imageUrl.startsWith('blob:')) {
      console.error('Attempted to store blob URL in database:', image.imageUrl);
      throw new Error('Cannot store blob URLs in database. Please upload the file first.');
    }

    // Validate that the image URL points to an actual file
    if (image.imageUrl.startsWith('/attached_assets/')) {
      const filePath = path.join(process.cwd(), image.imageUrl.substring(1));
      if (!fs.existsSync(filePath)) {
        console.error('Image file does not exist:', filePath);
        throw new Error('Image file not found on server');
      }
    }

    console.log('Creating hero image with validated URL:', image.imageUrl);

    const [newHeroImage] = await db.insert(heroImages).values({
      title: image.title,
      description: image.description || null,
      imageUrl: image.imageUrl,
      altText: image.altText || null,
      page: image.page || 'home',
      position: image.position || 0,
      isActive: image.isActive !== undefined ? image.isActive : true,
    }).returning();

    console.log('✓ Hero image created successfully with ID:', newHeroImage.id);

    return {
      ...newHeroImage,
      createdAt: newHeroImage.createdAt?.toISOString() || new Date().toISOString(),
      updatedAt: newHeroImage.updatedAt?.toISOString() || new Date().toISOString(),
    };
  }

  async getHeroImageById(id: number): Promise<HeroImage | null> {
    const [image] = await db.select().from(heroImages).where(eq(heroImages.id, id));
    if (!image) return null;

    return {
      ...image,
      createdAt: image.createdAt?.toISOString() || new Date().toISOString(),
      updatedAt: image.updatedAt?.toISOString() || new Date().toISOString(),
    };
  }

  async getAllHeroImages(): Promise<HeroImage[]> {
    const images = await db.select().from(heroImages);
    return images.map(image => ({
      ...image,
      createdAt: image.createdAt?.toISOString() || new Date().toISOString(),
      updatedAt: image.updatedAt?.toISOString() || new Date().toISOString(),
    }));
  }

  async getHeroImagesByPage(page?: string): Promise<HeroImage[]> {
    console.log(`Fetching hero images for page: "${page}"`);

    try {
      // Always fetch all active images first
      const allActiveImages = await db.select()
        .from(heroImages)
        .where(eq(heroImages.isActive, true))
        .orderBy(heroImages.position);

      console.log(`Total hero images available for page "${page}": ${allActiveImages.length}`);
      console.log(`Active hero images for page "${page}": ${allActiveImages.filter(img => img.isActive).length}`);

      // If no page specified or requesting all pages, return all active images
      if (!page || page === 'all' || page === 'undefined') {
        console.log(`Hero images requested for page "${page}": ${allActiveImages.length} found`);
        return allActiveImages.map(image => ({
          ...image,
          createdAt: image.createdAt?.toISOString() || new Date().toISOString(),
          updatedAt: image.updatedAt?.toISOString() || new Date().toISOString(),
        }));
      }

      // Filter for specific page
      const pageSpecificImages = allActiveImages.filter(img => img.page === page);

      console.log(`Hero images requested for page "${page}": ${pageSpecificImages.length} found`);

      // Always return page-specific images if they exist, otherwise return all active images
      const imagesToReturn = pageSpecificImages.length > 0 ? pageSpecificImages : allActiveImages;

      if (pageSpecificImages.length === 0 && allActiveImages.length > 0) {
        console.log(`No page-specific images for "${page}", returning all ${allActiveImages.length} active images`);
      }

      return imagesToReturn.map(image => ({
        ...image,
        createdAt: image.createdAt?.toISOString() || new Date().toISOString(),
        updatedAt: image.updatedAt?.toISOString() || new Date().toISOString(),
      }));

    } catch (error) {
      console.error(`Error fetching hero images for page "${page}":`, error);
      return [];
    }
  }

  async getHeroImageById(id: number): Promise<any | null> {
    const [image] = await db.select()
      .from(heroImages)
      .where(eq(heroImages.id, id));

    if (!image) return null;

    return {
      ...image,
      createdAt: image.createdAt?.toISOString() || new Date().toISOString(),
      updatedAt: image.updatedAt?.toISOString() || new Date().toISOString(),
    };
  }

  async deleteHeroImage(id: number): Promise<void> {
    console.log(`Attempting to delete hero image with ID: ${id}`);
    try {
      await db.delete(heroImages).where(eq(heroImages.id, id));
      console.log(`Successfully deleted hero image with ID: ${id}`);
    } catch (error) {
      console.error(`Error deleting hero image ${id}:`, error);
      throw error;
    }
  }

  async updateHeroImage(id: number, image: Partial<InsertHeroImage>): Promise<HeroImage> {
    const [updated] = await db.update(heroImages)
      .set({
        ...image,
        updatedAt: new Date(),
      })
      .where(eq(heroImages.id, id))
      .returning();

    if (!updated) throw new Error("Hero image not found");

    return {
      ...updated,
      createdAt: updated.createdAt?.toISOString() || new Date().toISOString(),
      updatedAt: updated.updatedAt?.toISOString() || new Date().toISOString(),
    };
  }

  async deleteHeroImage(id: number): Promise<void> {
    console.log(`Attempting to delete hero image with ID: ${id}`);

    // Validate that id is a valid number
    if (!id || isNaN(id) || id <= 0) {
      console.log(`Invalid hero image ID: ${id}`);
      throw new Error("Invalid hero image ID");
    }

    // Get the hero image first to access the imageUrl
    const [image] = await db.select().from(heroImages).where(eq(heroImages.id, id));
    if (!image) {
      console.log(`Hero image with ID ${id} not found in database`);
      throw new Error("Hero image not found");
    }

    console.log(`Found hero image: ${image.title} with imageUrl: ${image.imageUrl}`);

    // Delete the actual file FIRST before removing from database
    if (image.imageUrl && image.imageUrl.startsWith('/attached_assets/')) {
      // Remove leading slash to create proper file path
      const relativePath = image.imageUrl.substring(1); // Remove leading '/'
      const filePath = path.join(process.cwd(), relativePath);

      console.log(`Attempting to delete file at: ${filePath}`);

      try {
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
          console.log(`✓ Successfully deleted file: ${filePath}`);
        } else {
          console.log(`File not found at: ${filePath}`);
        }
      } catch (error) {
        console.error(`✗ Error deleting file ${filePath}:`, error);
        // Continue with database deletion even if file deletion fails
      }
    } else {
      console.log(`No file to delete or invalid path: ${image.imageUrl}`);
    }

    // Delete from database with proper error handling
    try {
      const result = await db.delete(heroImages).where(eq(heroImages.id, id));
      console.log(`✓ Successfully deleted hero image ${id} from database`);

      // Clear any cached entries to prevent reappearance
      await this.clearHeroImageCaches();

    } catch (error) {
      console.error(`Failed to delete hero image ${id} from database:`, error);
      throw new Error("Failed to delete hero image from database");
    }
  }

  // Intelligent Cropping Methods Implementation
  async analyzeImageForCropping(heroImageId: number): Promise<HeroImage> {
    const image = await this.getHeroImageById(heroImageId);
    if (!image) throw new Error("Hero image not found");

    // Import analysis service here to avoid circular dependencies
    const { ImageAnalysisService } = await import('./services/imageAnalysis');

    try {
      // Analyze the image and generate crop suggestions
      const { analysis, cropSuggestions } = await ImageAnalysisService.analyzeImage(image.imageUrl);

      // Store original image URL if not already stored
      const originalImageUrl = image.originalImageUrl || image.imageUrl;

      // Update the hero image with analysis results
      const [updated] = await db.update(heroImages)
        .set({
          originalImageUrl,
          cropSuggestions: cropSuggestions as any,
          imageAnalysis: analysis as any,
          updatedAt: new Date(),
        })
        .where(eq(heroImages.id, heroImageId))
        .returning();

      if (!updated) throw new Error("Failed to update hero image with analysis data");

      console.log(`✓ Image analysis complete for hero image ${heroImageId}: ${cropSuggestions.length} crop suggestions generated`);

      return {
        ...updated,
        cropSuggestions: cropSuggestions,
        imageAnalysis: analysis,
        createdAt: updated.createdAt?.toISOString() || new Date().toISOString(),
        updatedAt: updated.updatedAt?.toISOString() || new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error analyzing image for cropping:', error);
      throw new Error(`Failed to analyze image: ${error.message}`);
    }
  }

  async applyCropToHeroImage(heroImageId: number, cropId: string): Promise<HeroImage> {
    const image = await this.getHeroImageById(heroImageId);
    if (!image) throw new Error("Hero image not found");

    if (!image.cropSuggestions || !Array.isArray(image.cropSuggestions)) {
      throw new Error("No crop suggestions available. Please analyze the image first.");
    }

    // Find the specific crop suggestion
    const cropSuggestion = image.cropSuggestions.find((crop: CropSuggestion) => crop.id === cropId);
    if (!cropSuggestion) {
      throw new Error("Crop suggestion not found");
    }

    // Import analysis service
    const { ImageAnalysisService } = await import('./services/imageAnalysis');

    try {
      // Use original image URL if available, otherwise use current imageUrl
      const sourceImageUrl = image.originalImageUrl || image.imageUrl;

      // Generate unique filename for cropped image
      const timestamp = Date.now();
      const originalName = path.basename(sourceImageUrl, path.extname(sourceImageUrl));
      const extension = path.extname(sourceImageUrl);
      const croppedFileName = `${originalName}_cropped_${cropId}_${timestamp}${extension}`;
      const croppedImagePath = `/attached_assets/${croppedFileName}`;

      // Apply the crop and save the new image
      await ImageAnalysisService.applyCrop(sourceImageUrl, cropSuggestion, croppedImagePath);

      // Update crop history
      const currentHistory = Array.isArray(image.cropHistory) ? image.cropHistory : [];
      const newHistory = [...currentHistory, {
        ...cropSuggestion,
        appliedAt: new Date().toISOString(),
        appliedImageUrl: croppedImagePath
      }];

      // Update the database with the new cropped image
      const [updated] = await db.update(heroImages)
        .set({
          imageUrl: croppedImagePath, // Update to use cropped image
          activeCrop: cropSuggestion as any,
          cropHistory: newHistory as any,
          updatedAt: new Date(),
        })
        .where(eq(heroImages.id, heroImageId))
        .returning();

      if (!updated) throw new Error("Failed to update hero image with cropped version");

      console.log(`✓ Successfully applied crop "${cropId}" to hero image ${heroImageId}`);

      return {
        ...updated,
        activeCrop: cropSuggestion,
        cropHistory: newHistory,
        createdAt: updated.createdAt?.toISOString() || new Date().toISOString(),
        updatedAt: updated.updatedAt?.toISOString() || new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error applying crop to hero image:', error);
      throw new Error(`Failed to apply crop: ${error.message}`);
    }
  }

  async getHeroImageCropSuggestions(heroImageId: number): Promise<CropSuggestion[]> {
    const image = await this.getHeroImageById(heroImageId);
    if (!image) throw new Error("Hero image not found");

    if (!image.cropSuggestions || !Array.isArray(image.cropSuggestions)) {
      return [];
    }

    return image.cropSuggestions as CropSuggestion[];
  }

  async applyManualCropToHeroImage(heroImageId: number, cropArea: { x: number; y: number; width: number; height: number }): Promise<HeroImage> {
    const image = await this.getHeroImageById(heroImageId);
    if (!image) throw new Error("Hero image not found");

    try {
      const imageUrl = image.imageUrl;
      const imageFilename = path.basename(imageUrl);
      const imageExt = path.extname(imageFilename);
      const imageBasename = path.basename(imageFilename, imageExt);

      // Create cropped filename
      const timestamp = Date.now();
      const croppedFilename = `${imageBasename}_manual_crop_${timestamp}${imageExt}`;
      const croppedImagePath = `/attached_assets/${croppedFilename}`;
      const fullImagePath = path.join(this.attachedAssetsDir, imageFilename);
      const fullCroppedPath = path.join(this.attachedAssetsDir, croppedFilename);

      console.log(`Creating manual crop for ${imageFilename} with area:`, cropArea);

      // Use sharp to process the crop if available, otherwise use a fallback
      try {
        const sharp = (await import('sharp')).default;
        const imageBuffer = await fs.readFile(fullImagePath);
        const metadata = await sharp(imageBuffer).metadata();

        if (!metadata.width || !metadata.height) {
          throw new Error("Could not get image dimensions");
        }

        // Calculate crop coordinates in pixels
        const cropX = Math.round(metadata.width * cropArea.x);
        const cropY = Math.round(metadata.height * cropArea.y);
        const cropWidth = Math.round(metadata.width * cropArea.width);
        const cropHeight = Math.round(metadata.height * cropArea.height);

        // Apply the crop
        await sharp(imageBuffer)
          .extract({
            left: cropX,
            top: cropY,
            width: cropWidth,
            height: cropHeight
          })
          .jpeg({ quality: 90 })
          .toFile(fullCroppedPath);

        console.log(`✓ Manual crop applied using Sharp: ${croppedFilename}`);
      } catch (sharpError) {
        console.log('Sharp not available, using fallback crop method');

        // Fallback: just copy the original file with a new name
        // In a real implementation, you might want to use a different image processing library
        await fs.copyFile(fullImagePath, fullCroppedPath);
        console.log(`✓ Manual crop fallback applied: ${croppedFilename}`);
      }

      // Create manual crop record
      const manualCrop = {
        id: `manual-crop-${timestamp}`,
        type: 'manual' as const,
        cropArea,
        confidence: 1.0,
        appliedAt: new Date().toISOString(),
        reasoning: 'Manual crop applied by user'
      };

      // Update hero image record
      const updatedImage = await this.updateHeroImage(heroImageId, {
        imageUrl: `/attached_assets/${croppedFilename}`,
        cropHistory: [...(existingImage.cropHistory || []), manualCrop],
        activeCrop: manualCrop,
        updatedAt: new Date()
      });

      console.log(`✓ Manual crop applied successfully to hero image ${heroImageId}`);
      return updatedImage;

    } catch (error) {
      console.error(`Error applying manual crop to hero image ${heroImageId}:`, error);
      throw error;
    }
  }

  /**
   * Apply manual crop to a hero image (new method)
   */
  async applyManualCrop(heroImageId: number, cropArea: { x: number; y: number; width: number; height: number }): Promise<HeroImage> {
    try {
      console.log(`Starting manual crop application for hero image ${heroImageId}:`, cropArea);

      // Get existing hero image
      const existingImage = await this.getHeroImageById(heroImageId);
      if (!existingImage) {
        throw new Error(`Hero image with ID ${heroImageId} not found`);
      }

      // Generate unique filename for cropped image
      const timestamp = Date.now();
      const originalPath = existingImage.imageUrl.replace('/attached_assets/', '');
      const extension = originalPath.split('.').pop();
      const baseName = originalPath.replace(`.${extension}`, '');
      const croppedFilename = `${baseName}_manual_crop_${timestamp}.${extension}`;

      // Full paths
      const fullImagePath = path.join(this.attachedAssetsDir, originalPath);
      const fullCroppedPath = path.join(this.attachedAssetsDir, croppedFilename);

      // Check if original file exists
      if (!fs.existsSync(fullImagePath)) {
        throw new Error(`Original image file not found: ${fullImagePath}`);
      }

      try {
        // Try using Sharp for image processing
        const sharp = (await import('sharp')).default;
        const imageBuffer = await fs.readFile(fullImagePath);
        const metadata = await sharp(imageBuffer).metadata();

        if (!metadata.width || !metadata.height) {
          throw new Error('Could not determine image dimensions');
        }

        // Calculate crop coordinates in pixels
        const cropX = Math.round(metadata.width * cropArea.x);
        const cropY = Math.round(metadata.height * cropArea.y);
        const cropWidth = Math.round(metadata.width * cropArea.width);
        const cropHeight = Math.round(metadata.height * cropArea.height);

        // Apply the crop
        await sharp(imageBuffer)
          .extract({
            left: cropX,
            top: cropY,
            width: cropWidth,
            height: cropHeight
          })
          .jpeg({ quality: 90 })
          .toFile(fullCroppedPath);

        console.log(`✓ Manual crop applied using Sharp: ${croppedFilename}`);
      } catch (sharpError) {
        console.log('Sharp not available, using fallback crop method');

        // Fallback: just copy the original file with a new name
        await fs.copyFile(fullImagePath, fullCroppedPath);
        console.log(`✓ Manual crop fallback applied: ${croppedFilename}`);
      }

      // Create manual crop record
      const manualCrop = {
        id: `manual-crop-${timestamp}`,
        type: 'manual' as const,
        cropArea,
        confidence: 1.0,
        appliedAt: new Date().toISOString(),
        reasoning: 'Manual crop applied by user'
      };

      // Update hero image record
      const updatedImage = await this.updateHeroImage(heroImageId, {
        imageUrl: `/attached_assets/${croppedFilename}`,
        cropHistory: [...(existingImage.cropHistory || []), manualCrop],
        activeCrop: manualCrop,
        updatedAt: new Date()
      });

      console.log(`✓ Manual crop applied successfully to hero image ${heroImageId}`);
      return updatedImage;

    } catch (error) {
      console.error(`Error applying manual crop to hero image ${heroImageId}:`, error);
      throw error;
    }
  }



  // Helper method to clear hero image caches
  private async clearHeroImageCaches(): Promise<void> {
    // Clear any in-memory caches if they exist
    if (this.heroImages) {
      this.heroImages.clear();
    }
    console.log("✓ Hero image caches cleared");
  }



  // LiveStream Management Methods
  // Settings
  async createLiveStreamSettings(settings: InsertLiveStreamSettings, adminId: number): Promise<LiveStreamSettings> {
    const id = this.currentIds.liveStreamSettings++;
    const now = new Date();
    const newSettings: LiveStreamSettings = {
      ...settings,
      id,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId
    };
    this.liveStreamSettings.set(id, newSettings);
    return newSettings;
  }

  async getLiveStreamSettingsById(id: number): Promise<LiveStreamSettings | null> {
    return this.liveStreamSettings.get(id) || null;
  }

  async getActiveLiveStreamSettings(): Promise<LiveStreamSettings | null> {
    return Array.from(this.liveStreamSettings.values()).find(setting => setting.isActive) || null;
  }

  async updateLiveStreamSettings(id: number, settings: Partial<InsertLiveStreamSettings>): Promise<LiveStreamSettings> {
    const existing = this.liveStreamSettings.get(id);
    if (!existing) throw new Error("LiveStream settings not found");

    const updated: LiveStreamSettings = {
      ...existing,
      ...settings,
      updatedAt: new Date()
    };

    this.liveStreamSettings.set(id, updated);
    return updated;
  }

  async deleteLiveStreamSettings(id: number): Promise<void> {
    if (!this.liveStreamSettings.has(id)) throw new Error("LiveStream settings not found");

    // Also delete all related data
    const relatedChannels = Array.from(this.liveStreamChannels.values())
      .filter(channel => channel.settingsId === id)
      .map(channel => channel.id);

    const relatedSchedules = Array.from(this.liveStreamSchedules.values())
      .filter(schedule => schedule.settingsId === id)
      .map(schedule => schedule.id);

    const relatedDeities = Array.from(this.liveStreamDeities.values())
      .filter(deity => deity.settingsId === id)
      .map(deity => deity.id);

    // Delete all related records
    for (const channelId of relatedChannels) {
      this.liveStreamChannels.delete(channelId);
    }

    for (const scheduleId of relatedSchedules) {
      this.liveStreamSchedules.delete(scheduleId);
    }

    for (const deityId of relatedDeities) {
      this.liveStreamDeities.delete(deityId);
    }

    // Finally delete the settings
    this.liveStreamSettings.delete(id);
  }

  // Channels
  async createLiveStreamChannel(channel: InsertLiveStreamChannel): Promise<LiveStreamChannel> {
    const id = this.currentIds.liveStreamChannel++;
    const now = new Date();
    const newChannel: LiveStreamChannel = {
      ...channel,
      id,
      createdAt: now,
      updatedAt: now
    };
    this.liveStreamChannels.set(id, newChannel);
    return newChannel;
  }

  async getLiveStreamChannelById(id: number): Promise<LiveStreamChannel | null> {
    return this.liveStreamChannels.get(id) || null;
  }

  async getLiveStreamChannelsBySettings(settingsId: number): Promise<LiveStreamChannel[]> {
    return Array.from(this.liveStreamChannels.values())
      .filter(channel => channel.settingsId === settingsId)
      .sort((a, b) => a.order - b.order);
  }

  async updateLiveStreamChannel(id: number, channel: Partial<InsertLiveStreamChannel>): Promise<LiveStreamChannel> {
    const existing = this.liveStreamChannels.get(id);
    if (!existing) throw new Error("LiveStream channel not found");

    const updated: LiveStreamChannel = {
      ...existing,
      ...channel,
      updatedAt: new Date()
    };

    this.liveStreamChannels.set(id, updated);
    return updated;
  }

  async deleteLiveStreamChannel(id: number): Promise<void> {
    if (!this.liveStreamChannels.has(id)) throw new Error("LiveStream channel not found");
    this.liveStreamChannels.delete(id);
  }

  // Schedules
  async createLiveStreamSchedule(schedule: InsertLiveStreamSchedule): Promise<LiveStreamSchedule> {
    const id = this.currentIds.liveStreamSchedule++;
    const now = new Date();
    const newSchedule: LiveStreamSchedule = {
      ...schedule,
      id,
      createdAt: now,
      updatedAt: now
    };
    this.liveStreamSchedules.set(id, newSchedule);
    return newSchedule;
  }

  async getLiveStreamScheduleById(id: number): Promise<LiveStreamSchedule | null> {
    return this.liveStreamSchedules.get(id) || null;
  }

  async getLiveStreamSchedulesBySettings(settingsId: number): Promise<LiveStreamSchedule[]> {
    return Array.from(this.liveStreamSchedules.values())
      .filter(schedule => schedule.settingsId === settingsId)
      .sort((a, b) => a.order - b.order);
  }

  async updateLiveStreamSchedule(id: number, schedule: Partial<InsertLiveStreamSchedule>): Promise<LiveStreamSchedule> {
    const existing = this.liveStreamSchedules.get(id);
    if (!existing) throw new Error("LiveStream schedule not found");

    const updated: LiveStreamSchedule = {
      ...existing,
      ...schedule,
      updatedAt: new Date()
    };

    this.liveStreamSchedules.set(id, updated);
    return updated;
  }

  async deleteLiveStreamSchedule(id: number): Promise<void> {
    if (!this.liveStreamSchedules.has(id)) throw new Error("LiveStream schedule not found");
    this.liveStreamSchedules.delete(id);
  }

  // Deities
  async createLiveStreamDeity(deity: InsertLiveStreamDeity): Promise<LiveStreamDeity> {
    const id = this.currentIds.liveStreamDeity++;
    const now = new Date();
    const newDeity: LiveStreamDeity = {
      ...deity,
      id,
      createdAt: now,
      updatedAt: now
    };
    this.liveStreamDeities.set(id, newDeity);
    return newDeity;
  }

  async getLiveStreamDeityById(id: number): Promise<LiveStreamDeity | null> {
    return this.liveStreamDeities.get(id) || null;
  }

  async getLiveStreamDeitiesBySettings(settingsId: number): Promise<LiveStreamDeity[]> {
    return Array.from(this.liveStreamDeities.values())
      .filter(deity => deity.settingsId === settingsId)
      .sort((a, b) => a.order - b.order);
  }

  async updateLiveStreamDeity(id: number, deity: Partial<InsertLiveStreamDeity>): Promise<LiveStreamDeity> {
    const existing = this.liveStreamDeities.get(id);
    if (!existing) throw new Error("LiveStream deity not found");

    const updated: LiveStreamDeity = {
      ...existing,
      ...deity,
      updatedAt: new Date()
    };

    this.liveStreamDeities.set(id, updated);
    return updated;
  }

  async deleteLiveStreamDeity(id: number): Promise<void> {
    if (!this.liveStreamDeities.has(id)) throw new Error("LiveStream deity not found");
    this.liveStreamDeities.delete(id);
  }

  // =====================================================
  // Spiritual Activity Tracking Management
  // =====================================================

  // Activity Types
  async createSpiritualActivityType(type: InsertSpiritualActivityType, adminId: number): Promise<SpiritualActivityType> {
    const id = this.currentIds.spiritualActivityType++;
    const now = new Date();
    const newType: SpiritualActivityType = {
      id,
      name: type.name,
      description: type.description,
      category: type.category,
      pointsPerUnit: type.pointsPerUnit,
      unitType: type.unitType,
      icon: type.icon,
      isActive: type.isActive !== undefined ? type.isActive : true,
      createdAt: now,
      updatedAt: now,
      createdBy: adminId
    };
    this.spiritualActivityTypes.set(id, newType);
    return newType;
  }

  async getSpiritualActivityTypeById(id: number): Promise<SpiritualActivityType | null> {
    return this.spiritualActivityTypes.get(id) || null;
  }

  async getAllSpiritualActivityTypes(): Promise<SpiritualActivityType[]> {
    return Array.from(this.spiritualActivityTypes.values());
  }

  async updateSpiritualActivityType(id: number, type: Partial<InsertSpiritualActivityType>): Promise<SpiritualActivityType> {
    const existing = this.spiritualActivityTypes.get(id);
    if (!existing) throw new Error("Spiritual activity type not found");
    const updated: SpiritualActivityType = {
      ...existing,
      ...type,
      updatedAt: new Date()
    };
    this.spiritualActivityTypes.set(id, updated);
    return updated;
  }

  async deleteSpiritualActivityType(id: number): Promise<void> {
    if (!this.spiritualActivityTypes.has(id)) throw new Error("Spiritual activity type not found");
    this.spiritualActivityTypes.delete(id);
  }

  // Spiritual Activities
  async createSpiritualActivity(activity: InsertSpiritualActivity): Promise<SpiritualActivity> {
    const id = this.currentIds.spiritualActivity++;
    const now = new Date();
    const newActivity: SpiritualActivity = {
      id,
      userId: activity.userId,
      activityTypeId: activity.activityTypeId,
      title: activity.title,
      description: activity.description,
      startDate: activity.startDate,
      endDate: activity.endDate || null,
      targetValue: activity.targetValue,
      currentValue: activity.currentValue || 0,
      completionPercentage: activity.completionPercentage || 0,
      frequency: activity.frequency,
      status: activity.status || "active",
      pointsEarned: activity.pointsEarned || 0,
      milestones: activity.milestones || null,
      notes: activity.notes || null,
      reminderEnabled: activity.reminderEnabled || false,
      reminderTime: activity.reminderTime || null,
      createdAt: now,
      updatedAt: now
    };
    this.spiritualActivities.set(id, newActivity);
    return newActivity;
  }

  async getSpiritualActivityById(id: number): Promise<SpiritualActivity | null> {
    return this.spiritualActivities.get(id) || null;
  }



  async updateSpiritualActivity(id: number, activity: Partial<InsertSpiritualActivity>): Promise<SpiritualActivity> {
    const existing = this.spiritualActivities.get(id);
    if (!existing) throw new Error("Spiritual activity not found");
    const updated: SpiritualActivity = {
      ...existing,
      ...activity,
      updatedAt: new Date()
    };
    this.spiritualActivities.set(id, updated);
    return updated;
  }

  async deleteSpiritualActivity(id: number): Promise<void> {
    if (!this.spiritualActivities.has(id)) throw new Error("Spiritual activity not found");
    this.spiritualActivities.delete(id);
  }

  // Activity Logs
  async createSpiritualActivityLog(log: InsertSpiritualActivityLog): Promise<SpiritualActivityLog> {
    const id = this.currentIds.spiritualActivityLog++;
    const now = new Date();
    const newLog: SpiritualActivityLog = {
      id,
      activityId: log.activityId,
      userId: log.userId,
      date: log.date,
      value: log.value,
      notes: log.notes || null,
      pointsEarned: log.pointsEarned || 0,
      createdAt: now,
      updatedAt: now
    };
    this.spiritualActivityLogs.set(id, newLog);

    // Update the activity's current value and completion percentage
    const activity = await this.getSpiritualActivityById(log.activityId);
    if (activity) {
      const newValue = activity.currentValue + log.value;
      const percentage = activity.targetValue > 0
        ? Math.min(100, Math.round((newValue / activity.targetValue) * 100))
        : 0;

      await this.updateSpiritualActivity(activity.id, {
        currentValue: newValue,
        completionPercentage: percentage,
        pointsEarned: activity.pointsEarned + (log.pointsEarned || 0)
      });
    }

    return newLog;
  }

  async getSpiritualActivityLogById(id: number): Promise<SpiritualActivityLog | null> {
    return this.spiritualActivityLogs.get(id) || null;
  }

  async getSpiritualActivityLogs(activityId: number): Promise<SpiritualActivityLog[]> {
    return Array.from(this.spiritualActivityLogs.values())
      .filter(log => log.activityId === activityId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }



  async deleteSpiritualActivityLog(id: number): Promise<void> {
    const log = this.spiritualActivityLogs.get(id);
    if (!log) throw new Error("Spiritual activity log not found");

    // Update the activity's current value and completion percentage
    const activity = await this.getSpiritualActivityById(log.activityId);
    if (activity) {
      const newValue = Math.max(0, activity.currentValue - log.value);
      const percentage = activity.targetValue > 0
        ? Math.min(100, Math.round((newValue / activity.targetValue) * 100))
        : 0;

      await this.updateSpiritualActivity(activity.id, {
        currentValue: newValue,
        completionPercentage: percentage,
        pointsEarned: Math.max(0, activity.pointsEarned - (log.pointsEarned || 0))
      });
    }

    this.spiritualActivityLogs.delete(id);
  }

  // Spiritual Milestones
  async createSpiritualMilestone(milestone: InsertSpiritualMilestone): Promise<SpiritualMilestone> {
    const id = this.currentIds.spiritualMilestone++;
    const now = new Date();
    const newMilestone: SpiritualMilestone = {
      id,
      userId: milestone.userId,
      title: milestone.title,
      description: milestone.description,
      category: milestone.category,
      pointsAwarded: milestone.pointsAwarded,
      date: milestone.date,
      relatedActivityId: milestone.relatedActivityId || null,
      iconClass: milestone.iconClass || "award",
      createdAt: now,
      updatedAt: now
    };
    this.spiritualMilestones.set(id, newMilestone);
    return newMilestone;
  }

  async getSpiritualMilestoneById(id: number): Promise<SpiritualMilestone | null> {
    return this.spiritualMilestones.get(id) || null;
  }



  async deleteSpiritualMilestone(id: number): Promise<void> {
    if (!this.spiritualMilestones.has(id)) throw new Error("Spiritual milestone not found");
    this.spiritualMilestones.delete(id);
  }

  // ===============================
  // MISSING DEVOTEE METHODS - STUBS
  // ===============================
  async getAllDevotees(): Promise<Devotee[]> {
    return Array.from(this.devotees.values());
  }

  async getDevoteeById(id: number): Promise<Devotee | null> {
    return this.devotees.get(id) || null;
  }

  async createDevotee(devotee: InsertDevotee): Promise<Devotee> {
    const id = this.currentIds.devotee++;
    const now = new Date();
    const newDevotee: Devotee = {
      id,
      ...devotee,
      createdAt: now,
      updatedAt: now
    } as Devotee;
    this.devotees.set(id, newDevotee);
    return newDevotee;
  }

  async updateDevotee(id: number, devotee: Partial<InsertDevotee>): Promise<Devotee> {
    const existing = this.devotees.get(id);
    if (!existing) throw new Error("Devotee not found");
    const updated = { ...existing, ...devotee, updatedAt: new Date() };
    this.devotees.set(id, updated);
    return updated;
  }

  async deleteDevotee(id: number): Promise<void> {
    this.devotees.delete(id);
  }

  async getDevoteesByGroup(group: string): Promise<Devotee[]> {
    return Array.from(this.devotees.values()).filter(d =>
      d.spiritualLevel === group
    );
  }

  async searchDevotees(query: string): Promise<Devotee[]> {
    return Array.from(this.devotees.values()).filter(d =>
      d.name.toLowerCase().includes(query.toLowerCase())
    );
  }

  // ===============================
  // MISSING VIDEO METHODS - STUBS
  // ===============================
  async getAllVideoItems(): Promise<VideoItem[]> {
    return Array.from(this.videos.values());
  }

  async getVideoItemById(id: number): Promise<VideoItem | null> {
    return this.videos.get(id) || null;
  }

  async createVideoItem(video: InsertVideoItem, adminId: number): Promise<VideoItem> {
    const id = this.currentIds.video++;
    const now = new Date();
    const newVideo: VideoItem = {
      id,
      ...video,
      createdAt: now,
      createdBy: adminId
    } as VideoItem;
    this.videos.set(id, newVideo);
    return newVideo;
  }

  async updateVideoItem(id: number, video: Partial<InsertVideoItem>): Promise<VideoItem> {
    const existing = this.videos.get(id);
    if (!existing) throw new Error("Video not found");
    const updated = { ...existing, ...video };
    this.videos.set(id, updated);
    return updated;
  }

  async deleteVideoItem(id: number): Promise<void> {
    this.videos.delete(id);
  }

  // ===============================
  // MISSING DEVOTEE ACHIEVEMENT METHODS - STUBS
  // ===============================
  async getDevoteeAchievementById(id: number): Promise<DevoteeAchievement | null> {
    return this.devoteeAchievements.get(id) || null;
  }

  async createDevoteeAchievement(achievement: InsertDevoteeAchievement): Promise<DevoteeAchievement> {
    const id = this.currentIds.devoteeAchievement++;
    const now = new Date();
    const newAchievement: DevoteeAchievement = {
      id,
      ...achievement,
      createdAt: now,
      updatedAt: now
    } as DevoteeAchievement;
    this.devoteeAchievements.set(id, newAchievement);
    return newAchievement;
  }

  async updateDevoteeAchievement(id: number, achievement: Partial<InsertDevoteeAchievement>): Promise<DevoteeAchievement> {
    const existing = this.devoteeAchievements.get(id);
    if (!existing) throw new Error("Achievement not found");
    const updated = { ...existing, ...achievement };
    this.devoteeAchievements.set(id, updated);
    return updated;
  }

  async deleteDevoteeAchievement(id: number): Promise<void> {
    this.devoteeAchievements.delete(id);
  }

  // ===============================
  // MISSING DEVOTEE LEVEL METHODS - STUBS
  // ===============================
  async getAllDevoteeLevels(): Promise<DevoteeLevel[]> {
    return Array.from(this.devoteeLevels.values());
  }

  async getDevoteeLevelById(id: number): Promise<DevoteeLevel | null> {
    return this.devoteeLevels.get(id) || null;
  }

  async getDevoteeLevelByPoints(points: number): Promise<DevoteeLevel | null> {
    return Array.from(this.devoteeLevels.values()).find(level =>
      points >= level.minPoints && points <= level.maxPoints
    ) || null;
  }

  async createDevoteeLevel(level: InsertDevoteeLevel): Promise<DevoteeLevel> {
    const id = this.currentIds.devoteeLevel++;
    const now = new Date();
    const newLevel: DevoteeLevel = {
      id,
      ...level,
      createdAt: now,
      updatedAt: now
    } as DevoteeLevel;
    this.devoteeLevels.set(id, newLevel);
    return newLevel;
  }

  async updateDevoteeLevel(id: number, level: Partial<InsertDevoteeLevel>): Promise<DevoteeLevel> {
    const existing = this.devoteeLevels.get(id);
    if (!existing) throw new Error("Level not found");
    const updated = { ...existing, ...level };
    this.devoteeLevels.set(id, updated);
    return updated;
  }

  async deleteDevoteeLevel(id: number): Promise<void> {
    this.devoteeLevels.delete(id);
  }

  // ===============================
  // MISSING BADGE METHODS - STUBS
  // ===============================
  async getAllBadgeTypes(): Promise<any[]> {
    return Array.from(this.badgeTypes.values());
  }

  async createBadgeType(badgeType: any): Promise<any> {
    const id = this.currentIds.badgeType++;
    const newBadge = { id, ...badgeType };
    this.badgeTypes.set(id, newBadge);
    return newBadge;
  }

  async updateBadgeType(id: number, badgeType: Partial<any>): Promise<any> {
    const existing = this.badgeTypes.get(id);
    if (!existing) throw new Error("Badge type not found");
    const updated = { ...existing, ...badgeType };
    this.badgeTypes.set(id, updated);
    return updated;
  }

  async deleteBadgeType(id: number): Promise<void> {
    this.badgeTypes.delete(id);
  }
}

// Simplified Database Storage Implementation (permanent storage)
export class DatabaseStorage implements IStorage {
  // Admin user management
  async createAdmin(admin: InsertAdmin): Promise<AdminUser> {
    const hashedPassword = await bcrypt.hash(admin.password, 10);
    const [adminUser] = await db
      .insert(adminUsers)
      .values({
        ...admin,
        password: hashedPassword,
      })
      .returning();

    // Return without password for security
    const { password, ...adminWithoutPassword } = adminUser;
    return adminWithoutPassword as AdminUser;
  }

  async getAdminByUsername(username: string): Promise<AdminUser | null> {
    const [admin] = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.username, username));

    if (!admin) return null;

    const { password, ...adminWithoutPassword } = admin;
    return adminWithoutPassword as AdminUser;
  }

  async getAdminById(id: number): Promise<AdminUser | null> {
    const [admin] = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.id, id));

    if (!admin) return null;

    const { password, ...adminWithoutPassword } = admin;
    return adminWithoutPassword as AdminUser;
  }

  async verifyAdmin(username: string, password: string): Promise<AdminUser | null> {
    const [admin] = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.username, username));

    if (!admin) return null;

    const isValid = await bcrypt.compare(password, admin.password);
    if (!isValid) return null;

    const { password: _, ...adminWithoutPassword } = admin;
    return adminWithoutPassword as AdminUser;
  }

  async getAllAdminUsers(): Promise<AdminUser[]> {
    const admins = await db.select().from(adminUsers);
    return admins.map(admin => {
      const { password, ...adminWithoutPassword } = admin;
      return adminWithoutPassword as AdminUser;
    });
  }

  async deleteAdminUser(id: number): Promise<void> {
    await db.delete(adminUsers).where(eq(adminUsers.id, id));
  }

  // User Authentication for Seva App (separate from admin) - Database Implementation
  async createUser(user: InsertUser): Promise<User> {
    const userData: any = { ...user };
    
    // Hash password if provided
    if (user.password) {
      userData.password = await bcrypt.hash(user.password, 10);
    }
    
    const [newUser] = await db
      .insert(users)
      .values(userData)
      .returning();
    return newUser;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    console.log("DatabaseStorage: Searching for user with email:", email);
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email));
    console.log("DatabaseStorage: Found user:", user ? { id: user.id, email: user.email, name: user.name } : null);
    return user || null;
  }

  async getUserById(id: number): Promise<User | null> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, id));
    return user || null;
  }

  async getUserByPhone(phone: string): Promise<User | null> {
    console.log("DatabaseStorage: Searching for user with phone:", phone);
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.mobileNumber, phone));
    console.log("DatabaseStorage: Found user:", user ? { id: user.id, phone: user.mobileNumber, name: user.name } : null);
    return user || null;
  }

  async getUserByIdentifier(identifier: string): Promise<User | null> {
    console.log("DatabaseStorage: Searching for user with identifier:", identifier);
    
    // Try email first
    const emailUser = await this.getUserByEmail(identifier);
    if (emailUser) return emailUser;
    
    // Try phone number
    const phoneUser = await this.getUserByPhone(identifier);
    return phoneUser;
  }

  async verifyUser(email: string, password: string): Promise<User | null> {
    console.log("DatabaseStorage: Verifying user with email:", email);
    const user = await this.getUserByEmail(email);
    if (!user) {
      console.log("DatabaseStorage: User not found:", email);
      return null;
    }

    return this.verifyUserPassword(user, password);
  }

  async verifyUserByIdentifier(identifier: string, password?: string): Promise<User | null> {
    console.log("DatabaseStorage: Verifying user with identifier:", identifier);
    const user = await this.getUserByIdentifier(identifier);
    if (!user) {
      console.log("DatabaseStorage: User not found:", identifier);
      return null;
    }

    // If password is provided, verify it
    if (password) {
      return this.verifyUserPassword(user, password);
    }

    // For OTP login, just return the user if active
    if (!user.isActive) {
      console.log("DatabaseStorage: User account is inactive:", identifier);
      return null;
    }

    return user;
  }

  private async verifyUserPassword(user: User, password: string): Promise<User | null> {
    if (!user.isActive) {
      console.log("DatabaseStorage: User account is inactive:", user.email || user.mobileNumber);
      return null;
    }

    if (!user.password) {
      console.log("DatabaseStorage: User has no password set");
      return null;
    }

    console.log("DatabaseStorage: User found, checking password...");
    const isValid = await bcrypt.compare(password, user.password);
    console.log("DatabaseStorage: Password comparison result:", isValid);

    if (!isValid) {
      console.log("DatabaseStorage: Password verification failed");
      return null;
    }

    console.log("DatabaseStorage: User verification successful");
    return user;
  }

  async updateUserLastLogin(userId: number): Promise<void> {
    console.log("DatabaseStorage: Updating last login for user:", userId);
    await db
      .update(users)
      .set({
        lastLogin: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
    console.log("DatabaseStorage: Last login updated for user:", userId);
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User> {
    const [updated] = await db
      .update(users)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();
    if (!updated) throw new Error("User not found");
    return updated;
  }

  async deleteUser(id: number): Promise<void> {
    await db.delete(users).where(eq(users.id, id));
  }

  // Password Reset Methods - Database Implementation
  async setUserResetToken(userId: number, token: string, expiry: Date): Promise<void> {
    await db
      .update(users)
      .set({
        resetToken: token,
        resetTokenExpiry: expiry,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async getUserByResetToken(token: string): Promise<User | null> {
    const [user] = await db
      .select()
      .from(users)
      .where(and(
        eq(users.resetToken, token),
        sql`${users.resetTokenExpiry} > NOW()`
      ));
    return user || null;
  }

  async updateUserPassword(userId: number, hashedPassword: string): Promise<void> {
    await db
      .update(users)
      .set({
        password: hashedPassword,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async clearUserResetToken(userId: number): Promise<void> {
    await db
      .update(users)
      .set({
        resetToken: null,
        resetTokenExpiry: null,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async resetDefaultAdminPassword(): Promise<AdminUser | null> {
    const admin = await this.getAdminByUsername("admin");
    if (!admin) return null;

    const newPasswordHash = await bcrypt.hash("password", 10);
    await db
      .update(adminUsers)
      .set({ password: newPasswordHash })
      .where(eq(adminUsers.username, "admin"));

    console.log("Default admin password reset to: password");
    return admin;
  }

  // Seva Group Management - Database Implementation
  async createSevaGroup(group: InsertSevaGroup, adminId: number): Promise<SevaGroup> {
    const [newGroup] = await db
      .insert(sevaGroups)
      .values({
        ...group,
        createdBy: adminId,
      })
      .returning();
    return newGroup;
  }

  async getSevaGroupById(id: number): Promise<SevaGroup | null> {
    const [group] = await db
      .select()
      .from(sevaGroups)
      .where(eq(sevaGroups.id, id));
    return group || null;
  }

  async getAllSevaGroups(): Promise<SevaGroup[]> {
    return await db
      .select()
      .from(sevaGroups)
      .where(eq(sevaGroups.isEnabled, true))
      .orderBy(desc(sevaGroups.createdAt));
  }

  async updateSevaGroup(id: number, group: InsertSevaGroup): Promise<SevaGroup> {
    const [updatedGroup] = await db
      .update(sevaGroups)
      .set({
        ...group,
        updatedAt: new Date(),
      })
      .where(eq(sevaGroups.id, id))
      .returning();
    return updatedGroup;
  }

  async deleteSevaGroup(id: number): Promise<void> {
    // First delete all seva items associated with this group
    await db.delete(sevaItems).where(eq(sevaItems.groupId, id));

    // Then delete the seva group
    await db.delete(sevaGroups).where(eq(sevaGroups.id, id));
  }

  // Seva Types Management - Database Implementation
  async createSevaType(sevaType: InsertSevaType, adminId: number): Promise<SevaType> {
    const [newSevaType] = await db
      .insert(sevaTypes)
      .values({
        ...sevaType,
        createdBy: adminId,
      })
      .returning();
    return newSevaType;
  }

  async getSevaTypeById(id: number): Promise<SevaType | null> {
    const [sevaType] = await db
      .select()
      .from(sevaTypes)
      .where(eq(sevaTypes.id, id));
    return sevaType || null;
  }

  async getAllSevaTypes(): Promise<SevaType[]> {
    return await db
      .select()
      .from(sevaTypes)
      .orderBy(desc(sevaTypes.createdAt));
  }

  async updateSevaType(id: number, sevaType: InsertSevaType): Promise<SevaType> {
    const [updatedSevaType] = await db
      .update(sevaTypes)
      .set({
        ...sevaType,
        updatedAt: new Date(),
      })
      .where(eq(sevaTypes.id, id))
      .returning();
    return updatedSevaType;
  }

  async deleteSevaType(id: number): Promise<void> {
    await db.delete(sevaTypes).where(eq(sevaTypes.id, id));
  }

  async toggleSevaTypeActive(id: number, isActive: boolean): Promise<SevaType> {
    const [updatedSevaType] = await db
      .update(sevaTypes)
      .set({
        isActive,
        updatedAt: new Date(),
      })
      .where(eq(sevaTypes.id, id))
      .returning();
    return updatedSevaType;
  }

  // Seva Item Management - Database Implementation
  async getSevaItemByNameAndGroup(name: string, groupId: number): Promise<SevaItem | null> {
    const [item] = await db
      .select()
      .from(sevaItems)
      .where(and(eq(sevaItems.name, name), eq(sevaItems.groupId, groupId)));
    return item || null;
  }

  async createSevaItem(item: InsertSevaItem, adminId: number): Promise<SevaItem> {
    // Check for duplicate seva item in the same group
    const existingItem = await this.getSevaItemByNameAndGroup(item.name, item.groupId);
    if (existingItem) {
      throw new Error(`Seva item "${item.name}" already exists in this group`);
    }

    const [newItem] = await db
      .insert(sevaItems)
      .values({
        ...item,
        createdBy: adminId,
      })
      .returning();
    return newItem;
  }

  async getSevaItemById(id: number): Promise<SevaItem | null> {
    const [item] = await db
      .select()
      .from(sevaItems)
      .where(eq(sevaItems.id, id));
    return item || null;
  }

  async getAllSevaItems(): Promise<SevaItem[]> {
    return await db.select().from(sevaItems).orderBy(desc(sevaItems.createdAt));
  }

  async getSevaItemsByGroup(groupId: number): Promise<SevaItem[]> {
    return await db
      .select()
      .from(sevaItems)
      .where(eq(sevaItems.groupId, groupId))
      .orderBy(desc(sevaItems.createdAt));
  }

  async updateSevaItem(id: number, item: InsertSevaItem): Promise<SevaItem> {
    // Check for duplicate seva item in the same group (excluding current item)
    const existingItem = await this.getSevaItemByNameAndGroup(item.name, item.groupId);
    if (existingItem && existingItem.id !== id) {
      throw new Error(`Seva item "${item.name}" already exists in this group`);
    }

    const [updatedItem] = await db
      .update(sevaItems)
      .set({
        ...item,
        updatedAt: new Date(),
      })
      .where(eq(sevaItems.id, id))
      .returning();
    return updatedItem;
  }

  async deleteSevaItem(id: number): Promise<void> {
    await db.delete(sevaItems).where(eq(sevaItems.id, id));
  }

  // Minimal stub implementations for interface compliance
  async createStaffUser(): Promise<any> { throw new Error("Not implemented"); }
  async getStaffUserById(): Promise<any | null> { return null; }
  async getStaffUserByUsername(): Promise<any | null> { return null; }
  async getAllStaffUsers(): Promise<any[]> { return []; }
  async updateStaffUser(): Promise<any> { throw new Error("Not implemented"); }
  async deleteStaffUser(): Promise<void> { }

  async getAllSchedules(): Promise<any[]> { return []; }
  async createSchedule(): Promise<any> { throw new Error("Not implemented"); }
  async updateSchedule(): Promise<any> { throw new Error("Not implemented"); }
  async deleteSchedule(): Promise<void> { }

  async getAllPrograms(): Promise<any[]> { return []; }
  async createProgram(): Promise<any> { throw new Error("Not implemented"); }
  async updateProgram(): Promise<any> { throw new Error("Not implemented"); }
  async deleteProgram(): Promise<void> { }

  async getAllActivities(): Promise<any[]> { return []; }
  async createActivity(): Promise<any> { throw new Error("Not implemented"); }
  async updateActivity(): Promise<any> { throw new Error("Not implemented"); }
  async deleteActivity(): Promise<void> { }

  async createContactMessage(): Promise<any> { throw new Error("Not implemented"); }

  async getUserPreferences(): Promise<any | null> { return null; }
  async updateUserPreferences(): Promise<any> { throw new Error("Not implemented"); }
  async getPersonalizedContent(): Promise<any[]> { return []; }
  async trackUserJourney(): Promise<void> { }

  async getUserOnboarding(): Promise<any | null> { return null; }
  async createUserOnboarding(): Promise<any> { throw new Error("Not implemented"); }
  async updateUserOnboarding(): Promise<any> { throw new Error("Not implemented"); }
  async completeUserOnboarding(): Promise<any> { throw new Error("Not implemented"); }

  async createSurvey(): Promise<any> { throw new Error("Not implemented"); }
  async getSurvey(): Promise<any | null> { return null; }
  async getActiveSurveys(): Promise<any[]> { return []; }
  async getSurveyQuestions(): Promise<any[]> { return []; }
  async createSurveyQuestion(): Promise<any> { throw new Error("Not implemented"); }
  async submitSurveyResponse(): Promise<any> { throw new Error("Not implemented"); }
  async getSurveyResponses(): Promise<any[]> { return []; }

  async getAllFitnessPrograms(): Promise<any[]> { return []; }
  async getFitnessProgram(): Promise<any | null> { return null; }
  async createFitnessProgram(): Promise<any> { throw new Error("Not implemented"); }
  async updateFitnessProgram(): Promise<any> { throw new Error("Not implemented"); }
  async deleteFitnessProgram(): Promise<void> { }

  async getFitnessPreferences(): Promise<any | null> { return null; }
  async updateFitnessPreferences(): Promise<any> { throw new Error("Not implemented"); }

  async getFitnessRecommendations(): Promise<any[]> { return []; }
  async generateFitnessRecommendations(): Promise<any[]> { return []; }

  async createSevaBooking(booking: InsertSevaBooking): Promise<SevaBooking> {
    const [newBooking] = await db.insert(sevaBookings).values({
      userId: booking.userId,
      sevaItemId: booking.sevaItemId,
      bookingDate: booking.bookingDate,
      sevaDate: booking.sevaDate,
      sevaTime: booking.sevaTime,
      amount: booking.amount,
      paymentType: booking.paymentType,
      transactionId: booking.transactionId,
      status: booking.status || 'pending',
    }).returning();
    return newBooking;
  }

  async getSevaBookingById(id: number): Promise<SevaBooking | null> {
    const [booking] = await db.select().from(sevaBookings).where(eq(sevaBookings.id, id));
    return booking || null;
  }

  async getAllSevaBookings(): Promise<SevaBooking[]> {
    return await db.select().from(sevaBookings).orderBy(desc(sevaBookings.createdAt));
  }

  async getSevaBookingsByDevoteeId(devoteeId: number): Promise<SevaBooking[]> {
    return await db.select().from(sevaBookings)
      .where(eq(sevaBookings.devoteeId, devoteeId))
      .orderBy(desc(sevaBookings.createdAt));
  }



  async updateSevaBooking(id: number, booking: Partial<InsertSevaBooking>): Promise<SevaBooking> {
    const [updated] = await db.update(sevaBookings)
      .set({
        ...booking,
        updatedAt: new Date(),
      })
      .where(eq(sevaBookings.id, id))
      .returning();
    if (!updated) throw new Error("Seva booking not found");
    return updated;
  }

  async deleteSevaBooking(id: number): Promise<void> {
    await db.delete(sevaBookings).where(eq(sevaBookings.id, id));
  }

  async createDonation(): Promise<any> { throw new Error("Not implemented"); }
  async getDonationById(): Promise<any | null> { return null; }
  async getAllDonations(): Promise<any[]> { return []; }

  async getDonationsByDevoteeId(devoteeId: number): Promise<Donation[]> {
    // Since donations table is not implemented in DatabaseStorage, return empty array
    return [];
  }


  async createProject(): Promise<any> { throw new Error("Not implemented"); }
  async getProjectById(): Promise<any | null> { return null; }
  async getAllProjects(): Promise<any[]> { return []; }
  async updateProject(): Promise<any> { throw new Error("Not implemented"); }
  async deleteProject(): Promise<void> { }

  async createGalleryItem(item: InsertGalleryItem, adminId: number): Promise<GalleryItem> {
    const [newItem] = await db
      .insert(gallery)
      .values({
        ...item,
        createdBy: adminId,
      })
      .returning();
    return newItem;
  }

  async getGalleryItemById(id: number): Promise<GalleryItem | null> {
    const [item] = await db
      .select()
      .from(gallery)
      .where(eq(gallery.id, id));
    return item || null;
  }

  async getAllGalleryItems(): Promise<GalleryItem[]> {
    return await db.select().from(gallery).orderBy(desc(gallery.createdAt));
  }

  async deleteGalleryItem(id: number): Promise<void> {
    await db.delete(gallery).where(eq(gallery.id, id));
  }

  // Video Management - Database Implementation
  async createVideoItem(item: InsertVideoItem, adminId: number): Promise<VideoItem> {
    const [newItem] = await db
      .insert(videos)
      .values({
        ...item,
        createdBy: adminId,
      })
      .returning();
    return newItem;
  }

  async getVideoItemById(id: number): Promise<VideoItem | null> {
    const [item] = await db
      .select()
      .from(videos)
      .where(eq(videos.id, id));
    return item || null;
  }

  async getAllVideoItems(): Promise<VideoItem[]> {
    return await db.select().from(videos).orderBy(desc(videos.createdAt));
  }

  async updateVideoItem(id: number, item: InsertVideoItem): Promise<VideoItem> {
    const [updatedItem] = await db
      .update(videos)
      .set({
        ...item,
        updatedAt: new Date(),
      })
      .where(eq(videos.id, id))
      .returning();
    return updatedItem;
  }

  async deleteVideoItem(id: number): Promise<void> {
    await db.delete(videos).where(eq(videos.id, id));
  }

  async createEvent(): Promise<any> { throw new Error("Not implemented"); }
  async getEventById(): Promise<any | null> { return null; }
  async getAllEvents(): Promise<any[]> { return []; }
  async updateEvent(): Promise<any> { throw new Error("Not implemented"); }
  async deleteEvent(): Promise<void> { }

  async createNotification(): Promise<any> { throw new Error("Not implemented"); }
  async getNotificationById(): Promise<any | null> { return null; }
  async getAllNotifications(): Promise<any[]> { return []; }
  async updateNotification(): Promise<any> { throw new Error("Not implemented"); }
  async deleteNotification(): Promise<void> { }

  async createCalendarBlock(): Promise<any> { throw new Error("Not implemented"); }
  async getCalendarBlockById(): Promise<any | null> { return null; }
  async getAllCalendarBlocks(): Promise<any[]> { return []; }
  async updateCalendarBlock(): Promise<any> { throw new Error("Not implemented"); }
  async deleteCalendarBlock(): Promise<void> { }

  async createYoutubeLink(): Promise<any> { throw new Error("Not implemented"); }
  async getYoutubeLinkById(): Promise<any | null> { return null; }
  async getAllYoutubeLinks(): Promise<any[]> { return []; }
  async updateYoutubeLink(): Promise<any> { throw new Error("Not implemented"); }
  async deleteYoutubeLink(): Promise<void> { }

  // Hero Image Management - Database Implementation
  async createHeroImage(image: any, adminId: number): Promise<any> {
    const [newImage] = await db
      .insert(heroImages)
      .values({
        ...image,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      .returning();
    return newImage;
  }

  async getHeroImageById(id: number): Promise<any | null> {
    const [image] = await db
      .select()
      .from(heroImages)
      .where(eq(heroImages.id, id));
    return image || null;
  }

  async getAllHeroImages(page?: string): Promise<any[]> {
    let query = db.select().from(heroImages);

    if (page) {
      query = query.where(eq(heroImages.page, page));
    }

    const images = await query.orderBy(desc(heroImages.createdAt));
    return images.map(image => ({
      ...image,
      createdAt: image.createdAt?.toISOString() || new Date().toISOString(),
      updatedAt: image.updatedAt?.toISOString() || new Date().toISOString(),
    }));
  }

  async getHeroImagesByPage(page?: string): Promise<any[]> {
    console.log(`DatabaseStorage: Fetching hero images for page: "${page}"`);

    try {
      // Always fetch all active images first
      const allActiveImages = await db.select()
        .from(heroImages)
        .where(eq(heroImages.isActive, true))
        .orderBy(heroImages.position);

      console.log(`Total active hero images available: ${allActiveImages.length}`);

      // If no page specified or requesting all pages, return all active images
      if (!page || page === 'all' || page === 'undefined') {
        console.log(`Returning all ${allActiveImages.length} active images`);
        return allActiveImages.map(image => ({
          ...image,
          createdAt: image.createdAt?.toISOString() || new Date().toISOString(),
          updatedAt: image.updatedAt?.toISOString() || new Date().toISOString(),
        }));
      }

      // Filter for specific page
      const pageSpecificImages = allActiveImages.filter(img => img.page === page);
      console.log(`Found ${pageSpecificImages.length} images for page "${page}"`);

      // Always return page-specific images if they exist, otherwise return all active images
      const imagesToReturn = pageSpecificImages.length > 0 ? pageSpecificImages : allActiveImages;

      if (pageSpecificImages.length === 0 && allActiveImages.length > 0) {
        console.log(`No page-specific images for "${page}", returning all ${allActiveImages.length} active images`);
      }

      return imagesToReturn.map(image => ({
        ...image,
        createdAt: image.createdAt?.toISOString() || new Date().toISOString(),
        updatedAt: image.updatedAt?.toISOString() || new Date().toISOString(),
      }));
    } catch (error) {
      console.error(`DatabaseStorage: Error fetching hero images for page "${page}":`, error);
      return [];
    }
  }

  async updateHeroImage(id: number, image: any): Promise<any> {
    const [updatedImage] = await db
      .update(heroImages)
      .set({
        ...image,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(heroImages.id, id))
      .returning();
    return updatedImage;
  }

  async deleteHeroImage(id: number): Promise<void> {
    await db.delete(heroImages).where(eq(heroImages.id, id));
  }

  async updateHeroImageCrop(id: number, crop: any): Promise<any> {
    const [updatedImage] = await db
      .update(heroImages)
      .set({
        activeCrop: crop,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(heroImages.id, id))
      .returning();
    return updatedImage;
  }

  async setHeroImageAnalysis(id: number, analysis: any): Promise<any> {
    const [updatedImage] = await db
      .update(heroImages)
      .set({
        imageAnalysis: analysis,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(heroImages.id, id))
      .returning();
    return updatedImage;
  }

  async toggleHeroImageStatus(id: number): Promise<void> {
    const existing = await this.getHeroImageById(id);
    if (existing) {
      await db
        .update(heroImages)
        .set({
          isActive: !existing.isActive,
          updatedAt: new Date().toISOString(),
        })
        .where(eq(heroImages.id, id));
    }
  }

  async generateHeroImageId(): Promise<number> {
    const result = await db
      .select({ maxId: sql<number>`COALESCE(MAX(${heroImages.id}), 0)` })
      .from(heroImages);
    return (result[0]?.maxId || 0) + 1;
  }



  async createSpiritualActivityType(): Promise<any> { throw new Error("Not implemented"); }
  async getSpiritualActivityTypeById(): Promise<any | null> { return null; }
  async getAllSpiritualActivityTypes(): Promise<any[]> { return []; }
  async updateSpiritualActivityType(): Promise<any> { throw new Error("Not implemented"); }
  async deleteSpiritualActivityType(): Promise<void> { }

  async createSpiritualActivity(): Promise<any> { throw new Error("Not implemented"); }
  async getSpiritualActivityById(): Promise<any | null> { return null; }

  async updateSpiritualActivity(): Promise<any> { throw new Error("Not implemented"); }
  async deleteSpiritualActivity(): Promise<void> { }

  async logSpiritualActivity(): Promise<any> { throw new Error("Not implemented"); }
  async getSpiritualActivityLog(): Promise<any[]> { return []; }
  async updateSpiritualActivityLog(): Promise<any> { throw new Error("Not implemented"); }
  async deleteSpiritualActivityLog(): Promise<void> { }

  async createSpiritualMilestone(): Promise<any> { throw new Error("Not implemented"); }
  async getSpiritualMilestoneById(): Promise<any | null> { return null; }
  async getAllSpiritualMilestones(): Promise<any[]> { return []; }
  async updateSpiritualMilestone(): Promise<any> { throw new Error("Not implemented"); }
  async deleteSpiritualMilestone(): Promise<void> { }


  // LiveStream Management - Fall back to MemStorage implementation
  private memStorage = new MemStorage();

  async createLiveStreamSettings(settings: InsertLiveStreamSettings, adminId: number): Promise<LiveStreamSettings> {
    return await this.memStorage.createLiveStreamSettings(settings, adminId);
  }

  async getLiveStreamSettingsById(id: number): Promise<LiveStreamSettings | null> {
    return await this.memStorage.getLiveStreamSettingsById(id);
  }

  async getActiveLiveStreamSettings(): Promise<LiveStreamSettings | null> {
    return await this.memStorage.getActiveLiveStreamSettings();
  }

  async updateLiveStreamSettings(id: number, settings: Partial<InsertLiveStreamSettings>): Promise<LiveStreamSettings> {
    return await this.memStorage.updateLiveStreamSettings(id, settings);
  }

  async deleteLiveStreamSettings(id: number): Promise<void> {
    return await this.memStorage.deleteLiveStreamSettings(id);
  }

  async createLiveStreamChannel(channel: InsertLiveStreamChannel): Promise<LiveStreamChannel> {
    return await this.memStorage.createLiveStreamChannel(channel);
  }

  async getLiveStreamChannelById(id: number): Promise<LiveStreamChannel | null> {
    return await this.memStorage.getLiveStreamChannelById(id);
  }

  async getLiveStreamChannelsBySettings(settingsId: number): Promise<LiveStreamChannel[]> {
    return await this.memStorage.getLiveStreamChannelsBySettings(settingsId);
  }

  async updateLiveStreamChannel(id: number, channel: Partial<InsertLiveStreamChannel>): Promise<LiveStreamChannel> {
    return await this.memStorage.updateLiveStreamChannel(id, channel);
  }

  async deleteLiveStreamChannel(id: number): Promise<void> {
    return await this.memStorage.deleteLiveStreamChannel(id);
  }

  async createLiveStreamSchedule(schedule: InsertLiveStreamSchedule): Promise<LiveStreamSchedule> {
    return await this.memStorage.createLiveStreamSchedule(schedule);
  }

  async getLiveStreamScheduleById(id: number): Promise<LiveStreamSchedule | null> {
    return await this.memStorage.getLiveStreamScheduleById(id);
  }

  async getLiveStreamSchedulesBySettings(settingsId: number): Promise<LiveStreamSchedule[]> {
    return await this.memStorage.getLiveStreamSchedulesBySettings(settingsId);
  }

  async updateLiveStreamSchedule(id: number, schedule: Partial<InsertLiveStreamSchedule>): Promise<LiveStreamSchedule> {
    return await this.memStorage.updateLiveStreamSchedule(id, schedule);
  }

  async deleteLiveStreamSchedule(id: number): Promise<void> {
    return await this.memStorage.deleteLiveStreamSchedule(id);
  }

  async createLiveStreamDeity(deity: InsertLiveStreamDeity): Promise<LiveStreamDeity> {
    return await this.memStorage.createLiveStreamDeity(deity);
  }

  async getLiveStreamDeityById(id: number): Promise<LiveStreamDeity | null> {
    return await this.memStorage.getLiveStreamDeityById(id);
  }

  async getLiveStreamDeitiesBySettings(settingsId: number): Promise<LiveStreamDeity[]> {
    return await this.memStorage.getLiveStreamDeitiesBySettings(settingsId);
  }

  async updateLiveStreamDeity(id: number, deity: Partial<InsertLiveStreamDeity>): Promise<LiveStreamDeity> {
    return await this.memStorage.updateLiveStreamDeity(id, deity);
  }

  async deleteLiveStreamDeity(id: number): Promise<void> {
    return await this.memStorage.deleteLiveStreamDeity(id);
  }

  // Badge System Management - Database Implementation
  async getAllBadgeTypes(): Promise<BadgeType[]> {
    return await db.select().from(badgeTypes).where(eq(badgeTypes.isActive, true));
  }

  async createBadgeType(badgeType: InsertBadgeType): Promise<BadgeType> {
    const [newBadgeType] = await db
      .insert(badgeTypes)
      .values(badgeType)
      .returning();
    return newBadgeType;
  }

  async updateBadgeType(id: number, badgeType: Partial<InsertBadgeType>): Promise<BadgeType> {
    const [updated] = await db
      .update(badgeTypes)
      .set({ ...badgeType, updatedAt: new Date() })
      .where(eq(badgeTypes.id, id))
      .returning();
    return updated;
  }

  async deleteBadgeType(id: number): Promise<void> {
    await db.delete(badgeTypes).where(eq(badgeTypes.id, id));
  }

  async getBadgeTypeById(id: number): Promise<BadgeType | null> {
    const [badgeType] = await db
      .select()
      .from(badgeTypes)
      .where(eq(badgeTypes.id, id));
    return badgeType || null;
  }

  // ================================
  // DEVOTEE MANAGEMENT IMPLEMENTATION
  // ================================

  async createDevotee(devotee: InsertDevotee): Promise<Devotee> {
    const [newDevotee] = await db
      .insert(devotees)
      .values(devotee)
      .returning();
    return newDevotee;
  }

  async getDevoteeById(id: number): Promise<Devotee | null> {
    const [devotee] = await db
      .select()
      .from(devotees)
      .where(eq(devotees.id, id));
    return devotee || null;
  }

  async getAllDevotees(): Promise<Devotee[]> {
    return await db.select().from(devotees).orderBy(asc(devotees.name));
  }

  async updateDevotee(id: number, devotee: Partial<InsertDevotee>): Promise<Devotee> {
    const [updated] = await db
      .update(devotees)
      .set({ ...devotee, updatedAt: new Date() })
      .where(eq(devotees.id, id))
      .returning();
    return updated;
  }

  async deleteDevotee(id: number): Promise<void> {
    await db.delete(devotees).where(eq(devotees.id, id));
  }

  async getDevoteesByGroup(group: string): Promise<Devotee[]> {
    return await db
      .select()
      .from(devotees)
      .where(eq(devotees.devoteeGroup, group))
      .orderBy(asc(devotees.name));
  }

  async searchDevotees(query: string): Promise<Devotee[]> {
    return await db
      .select()
      .from(devotees)
      .where(sql`${devotees.name} ILIKE ${'%' + query + '%'} OR ${devotees.mobileNumber} ILIKE ${'%' + query + '%'}`)
      .orderBy(asc(devotees.name));
  }

  // Devotee Achievements
  async createDevoteeAchievement(achievement: InsertDevoteeAchievement): Promise<DevoteeAchievement> {
    const [newAchievement] = await db
      .insert(devoteeAchievements)
      .values(achievement)
      .returning();
    return newAchievement;
  }

  async getDevoteeAchievementById(id: number): Promise<DevoteeAchievement | null> {
    const [achievement] = await db
      .select()
      .from(devoteeAchievements)
      .where(eq(devoteeAchievements.id, id));
    return achievement || null;
  }

  async getDevoteeAchievementsByDevoteeId(devoteeId: number): Promise<DevoteeAchievement[]> {
    return await db
      .select()
      .from(devoteeAchievements)
      .where(eq(devoteeAchievements.devoteeId, devoteeId))
      .orderBy(desc(devoteeAchievements.achievedAt));
  }

  async updateDevoteeAchievement(id: number, achievement: Partial<InsertDevoteeAchievement>): Promise<DevoteeAchievement> {
    const [updated] = await db
      .update(devoteeAchievements)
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
    const [newLevel] = await db
      .insert(devoteeLevels)
      .values(level)
      .returning();
    return newLevel;
  }

  async getDevoteeLevelById(id: number): Promise<DevoteeLevel | null> {
    const [level] = await db
      .select()
      .from(devoteeLevels)
      .where(eq(devoteeLevels.id, id));
    return level || null;
  }

  async getAllDevoteeLevels(): Promise<DevoteeLevel[]> {
    return await db.select().from(devoteeLevels).orderBy(asc(devoteeLevels.levelNumber));
  }

  async updateDevoteeLevel(id: number, level: Partial<InsertDevoteeLevel>): Promise<DevoteeLevel> {
    const [updated] = await db
      .update(devoteeLevels)
      .set(level)
      .where(eq(devoteeLevels.id, id))
      .returning();
    return updated;
  }

  async deleteDevoteeLevel(id: number): Promise<void> {
    await db.delete(devoteeLevels).where(eq(devoteeLevels.id, id));
  }

  async resetDefaultAdminPassword(): Promise<any | null> { return null; }
}

// Initialize essential admin user - no sample data
async function initializeBasicAdminIfNeeded() {
  try {
    // Check if admin already exists
    const existingAdmin = await db.select().from(adminUsers).where(eq(adminUsers.username, "admin"));

    if (existingAdmin.length === 0) {
      // Create default admin
      const hashedPassword = await bcrypt.hash("password", 10);
      await db.insert(adminUsers).values({
        username: "admin",
        password: hashedPassword,
        mobileNumber: "9876543210"
      });
      console.log("✓ Default admin user created (username: admin, password: password)");
    }

    console.log("✓ Admin user already exists or created successfully");

  } catch (error) {
    console.error("Error initializing database:", error);
  }
}

export const storage = new DatabaseStorage();

// Database initialization runs once only when needed
initializeBasicAdminIfNeeded();