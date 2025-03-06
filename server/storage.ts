import {
  type Schedule,
  type Program,
  type Activity,
  type ContactMessage,
  type InsertSchedule,
  type InsertProgram,
  type InsertActivity,
  type InsertContact,
} from "@shared/schema";

export interface IStorage {
  getAllSchedules(): Promise<Schedule[]>;
  getAllPrograms(): Promise<Program[]>;
  getAllActivities(): Promise<Activity[]>;
  createContactMessage(message: InsertContact): Promise<ContactMessage>;
}

export class MemStorage implements IStorage {
  private schedules: Map<number, Schedule>;
  private programs: Map<number, Program>;
  private activities: Map<number, Activity>;
  private messages: Map<number, ContactMessage>;
  private currentIds: {
    schedule: number;
    program: number;
    activity: number;
    message: number;
  };

  constructor() {
    this.schedules = new Map();
    this.programs = new Map();
    this.activities = new Map();
    this.messages = new Map();
    this.currentIds = {
      schedule: 1,
      program: 1,
      activity: 1,
      message: 1,
    };

    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample temple schedules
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

    // Sample educational programs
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

    // Sample social activities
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

    sampleSchedules.forEach((schedule) => {
      const id = this.currentIds.schedule++;
      this.schedules.set(id, { ...schedule, id });
    });

    samplePrograms.forEach((program) => {
      const id = this.currentIds.program++;
      this.programs.set(id, { ...program, id });
    });

    sampleActivities.forEach((activity) => {
      const id = this.currentIds.activity++;
      this.activities.set(id, { ...activity, id });
    });
  }

  async getAllSchedules(): Promise<Schedule[]> {
    return Array.from(this.schedules.values());
  }

  async getAllPrograms(): Promise<Program[]> {
    return Array.from(this.programs.values());
  }

  async getAllActivities(): Promise<Activity[]> {
    return Array.from(this.activities.values());
  }

  async createContactMessage(message: InsertContact): Promise<ContactMessage> {
    const id = this.currentIds.message++;
    const newMessage = { ...message, id };
    this.messages.set(id, newMessage);
    return newMessage;
  }
}

export const storage = new MemStorage();
