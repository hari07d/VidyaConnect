import * as bcrypt from "bcryptjs";
import {
  type AdminUser,
  type Schedule,
  type Program,
  type Activity,
  type ContactMessage,
  type UserPreference,
  type JourneyTracking,
  type PersonalizedContent,
  type FeedbackSurvey,
  type SurveyQuestion,
  type SurveyResponse,
  type InsertAdmin,
  type InsertSchedule,
  type InsertProgram,
  type InsertActivity,
  type InsertContact,
  type InsertSurvey,
  type InsertQuestion,
  type InsertResponse,
  type FitnessProgram,
  type FitnessPreference,
  type FitnessRecommendation,
  type InsertFitnessProgram,
  type InsertFitnessPreference,
  type InsertFitnessRecommendation,
} from "@shared/schema";

export interface IStorage {
  // Admin user management
  createAdmin(admin: InsertAdmin): Promise<AdminUser>;
  getAdminByUsername(username: string): Promise<AdminUser | null>;
  verifyAdmin(username: string, password: string): Promise<AdminUser | null>;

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
}

export class MemStorage implements IStorage {
  private admins: Map<number, AdminUser>;
  private schedules: Map<number, Schedule>;
  private programs: Map<number, Program>;
  private activities: Map<number, Activity>;
  private messages: Map<number, ContactMessage>;
  private userPreferences: Map<string, UserPreference>;
  private journeyTracking: Map<string, JourneyTracking[]>;
  private personalizedContent: Map<string, PersonalizedContent[]>;
  private surveys: Map<number, FeedbackSurvey>;
  private questions: Map<number, SurveyQuestion[]>;
  private responses: Map<number, SurveyResponse[]>;
  private fitnessPrograms: Map<number, FitnessProgram>;
  private fitnessPreferences: Map<string, FitnessPreference>;
  private fitnessRecommendations: Map<string, FitnessRecommendation[]>;

  private currentIds: {
    admin: number;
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
  };

  constructor() {
    this.admins = new Map();
    this.schedules = new Map();
    this.programs = new Map();
    this.activities = new Map();
    this.messages = new Map();
    this.userPreferences = new Map();
    this.journeyTracking = new Map();
    this.personalizedContent = new Map();
    this.surveys = new Map();
    this.questions = new Map();
    this.responses = new Map();
    this.fitnessPrograms = new Map();
    this.fitnessPreferences = new Map();
    this.fitnessRecommendations = new Map();
    this.currentIds = {
      admin: 1,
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
    };

    // Initialize with sample data
    this.initializeData();
  }

  private async initializeData() {
    // Create default admin
    await this.createAdmin({
      username: "admin",
      password: "admin123", // This will be hashed in createAdmin
    });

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
    ];

    for (const activity of sampleActivities) {
      await this.createActivity(activity, 1);
    }
  }

  // Admin user management
  async createAdmin(admin: InsertAdmin): Promise<AdminUser> {
    const hashedPassword = await bcrypt.hash(admin.password, 10);
    const id = this.currentIds.admin++;
    const now = new Date();
    const newAdmin: AdminUser = {
      id,
      username: admin.username,
      password: hashedPassword,
      createdAt: now,
    };
    this.admins.set(id, newAdmin);
    return newAdmin;
  }

  async getAdminByUsername(username: string): Promise<AdminUser | null> {
    return Array.from(this.admins.values()).find(
      (admin) => admin.username === username
    ) || null;
  }

  async verifyAdmin(
    username: string,
    password: string
  ): Promise<AdminUser | null> {
    const admin = await this.getAdminByUsername(username);
    if (!admin) return null;
    const isValid = await bcrypt.compare(password, admin.password);
    return isValid ? admin : null;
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

  // Feedback Survey Methods
  async createSurvey(survey: InsertSurvey, adminId: number): Promise<FeedbackSurvey> {
    const id = this.currentIds.survey++;
    const now = new Date();
    const newSurvey: FeedbackSurvey = {
      ...survey,
      id,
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
}

export const storage = new MemStorage();