import { type User, type InsertUser, type Patient, type InsertPatient, type Reflection, type InsertReflection, type Session, type InsertSession } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Patients
  getPatient(id: string): Promise<Patient | undefined>;
  getPatientsByProvider(providerId: string): Promise<Patient[]>;
  createPatient(patient: InsertPatient): Promise<Patient>;
  updatePatientActivity(patientId: string): Promise<void>;
  
  // Reflections
  createReflection(reflection: InsertReflection): Promise<Reflection>;
  getReflectionsByUser(userId: string): Promise<Reflection[]>;
  
  // Sessions
  createSession(session: InsertSession): Promise<Session>;
  getSessionsByPatient(patientId: string): Promise<Session[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private patients: Map<string, Patient>;
  private reflections: Map<string, Reflection>;
  private sessions: Map<string, Session>;

  constructor() {
    this.users = new Map();
    this.patients = new Map();
    this.reflections = new Map();
    this.sessions = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create sample provider
    const providerId = randomUUID();
    const provider: User = {
      id: providerId,
      firstName: "Dr. Sarah",
      lastName: "Martinez",
      email: "provider@mindtrack.com",
      role: "provider",
      createdAt: new Date(),
    };
    this.users.set(providerId, provider);

    // Create sample users
    const user1Id = randomUUID();
    const user1: User = {
      id: user1Id,
      firstName: "Sarah",
      lastName: "Johnson",
      email: "sarah.johnson@email.com",
      role: "user",
      createdAt: new Date(),
    };
    this.users.set(user1Id, user1);

    const user2Id = randomUUID();
    const user2: User = {
      id: user2Id,
      firstName: "Michael",
      lastName: "Chen",
      email: "michael.chen@email.com",
      role: "user",
      createdAt: new Date(),
    };
    this.users.set(user2Id, user2);

    const user3Id = randomUUID();
    const user3: User = {
      id: user3Id,
      firstName: "Emma",
      lastName: "Rodriguez",
      email: "emma.rodriguez@email.com",
      role: "user",
      createdAt: new Date(),
    };
    this.users.set(user3Id, user3);

    // Create sample patients
    const patient1: Patient = {
      id: randomUUID(),
      userId: user1Id,
      providerId: providerId,
      riskFlag: "low",
      lastActivity: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      onboardingData: { mood: "4", goal: "anxiety", preference: "video" },
      createdAt: new Date(),
    };
    this.patients.set(patient1.id, patient1);

    const patient2: Patient = {
      id: randomUUID(),
      userId: user2Id,
      providerId: providerId,
      riskFlag: "medium",
      lastActivity: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      onboardingData: { mood: "2", goal: "depression", preference: "audio" },
      createdAt: new Date(),
    };
    this.patients.set(patient2.id, patient2);

    const patient3: Patient = {
      id: randomUUID(),
      userId: user3Id,
      providerId: providerId,
      riskFlag: "low",
      lastActivity: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      onboardingData: { mood: "5", goal: "general", preference: "interactive" },
      createdAt: new Date(),
    };
    this.patients.set(patient3.id, patient3);

    // Create sample sessions for each patient
    const sessions = [
      // Sarah's sessions
      { patientId: patient1.id, activity: "Completed daily reflection and wellness video", mood: 7, date: new Date(Date.now() - 2 * 60 * 60 * 1000) },
      { patientId: patient1.id, activity: "Morning meditation and goal setting", mood: 6, date: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      { patientId: patient1.id, activity: "Therapy session with Dr. Martinez", mood: 8, date: new Date(Date.now() - 48 * 60 * 60 * 1000) },
      
      // Michael's sessions
      { patientId: patient2.id, activity: "Missed scheduled session", mood: 4, date: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      { patientId: patient2.id, activity: "Completed breathing exercises", mood: 5, date: new Date(Date.now() - 72 * 60 * 60 * 1000) },
      { patientId: patient2.id, activity: "Initial assessment call", mood: 3, date: new Date(Date.now() - 96 * 60 * 60 * 1000) },
      
      // Emma's sessions
      { patientId: patient3.id, activity: "Watched wellness video", mood: 8, date: new Date(Date.now() - 5 * 60 * 60 * 1000) },
      { patientId: patient3.id, activity: "Evening reflection and gratitude practice", mood: 7, date: new Date(Date.now() - 29 * 60 * 60 * 1000) },
      { patientId: patient3.id, activity: "Mindfulness session", mood: 9, date: new Date(Date.now() - 53 * 60 * 60 * 1000) },
    ];

    sessions.forEach(session => {
      const sessionId = randomUUID();
      const fullSession: Session = {
        id: sessionId,
        patientId: session.patientId,
        activity: session.activity,
        mood: session.mood,
        notes: null,
        date: session.date,
      };
      this.sessions.set(sessionId, fullSession);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getPatient(id: string): Promise<Patient | undefined> {
    return this.patients.get(id);
  }

  async getPatientsByProvider(providerId: string): Promise<Patient[]> {
    return Array.from(this.patients.values()).filter(
      patient => patient.providerId === providerId
    );
  }

  async createPatient(insertPatient: InsertPatient): Promise<Patient> {
    const id = randomUUID();
    const patient: Patient = {
      ...insertPatient,
      id,
      lastActivity: new Date(),
      createdAt: new Date(),
    };
    this.patients.set(id, patient);
    return patient;
  }

  async updatePatientActivity(patientId: string): Promise<void> {
    const patient = this.patients.get(patientId);
    if (patient) {
      patient.lastActivity = new Date();
      this.patients.set(patientId, patient);
    }
  }

  async createReflection(insertReflection: InsertReflection): Promise<Reflection> {
    const id = randomUUID();
    const reflection: Reflection = {
      ...insertReflection,
      id,
      date: new Date(),
    };
    this.reflections.set(id, reflection);
    return reflection;
  }

  async getReflectionsByUser(userId: string): Promise<Reflection[]> {
    return Array.from(this.reflections.values()).filter(
      reflection => reflection.userId === userId
    );
  }

  async createSession(insertSession: InsertSession): Promise<Session> {
    const id = randomUUID();
    const session: Session = {
      ...insertSession,
      id,
      date: new Date(),
    };
    this.sessions.set(id, session);
    return session;
  }

  async getSessionsByPatient(patientId: string): Promise<Session[]> {
    return Array.from(this.sessions.values()).filter(
      session => session.patientId === patientId
    ).sort((a, b) => b.date.getTime() - a.date.getTime());
  }
}

export const storage = new MemStorage();
