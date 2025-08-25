import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertReflectionSchema, insertSessionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Provider login
  app.post("/api/provider/login", async (req, res) => {
    const { inviteCode } = req.body;
    
    if (inviteCode !== "THERAPY123") {
      return res.status(401).json({ message: "Invalid invite code" });
    }
    
    // Return sample provider for demo
    const provider = Array.from((storage as any).users.values()).find((user: any) => user.role === "provider");
    res.json({ provider });
  });

  // Get patients for provider
  app.get("/api/provider/:providerId/patients", async (req, res) => {
    try {
      const { providerId } = req.params;
      const patients = await storage.getPatientsByProvider(providerId);
      
      // Get user details for each patient
      const patientsWithUsers = await Promise.all(
        patients.map(async (patient) => {
          const user = await storage.getUser(patient.userId);
          return {
            ...patient,
            user,
          };
        })
      );
      
      res.json(patientsWithUsers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch patients" });
    }
  });

  // Get patient details with sessions
  app.get("/api/patients/:patientId", async (req, res) => {
    try {
      const { patientId } = req.params;
      const patient = await storage.getPatient(patientId);
      
      if (!patient) {
        return res.status(404).json({ message: "Patient not found" });
      }
      
      const user = await storage.getUser(patient.userId);
      const sessions = await storage.getSessionsByPatient(patientId);
      
      res.json({
        ...patient,
        user,
        sessions: sessions.slice(0, 3), // Last 3 sessions
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch patient details" });
    }
  });

  // User signup
  app.post("/api/users/signup", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const existingUser = await storage.getUserByEmail(userData.email);
      
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }
      
      const user = await storage.createUser(userData);
      res.json({ user });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create user" });
    }
  });

  // Complete onboarding
  app.post("/api/users/:userId/onboarding", async (req, res) => {
    try {
      const { userId } = req.params;
      const { onboardingData } = req.body;
      
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Create patient record
      const patient = await storage.createPatient({
        userId,
        providerId: null, // Will be assigned later
        onboardingData,
        riskFlag: "low",
      });
      
      res.json({ patient });
    } catch (error) {
      res.status(500).json({ message: "Failed to complete onboarding" });
    }
  });

  // Create reflection
  app.post("/api/reflections", async (req, res) => {
    try {
      const reflectionData = insertReflectionSchema.parse(req.body);
      const reflection = await storage.createReflection(reflectionData);
      
      // Update patient activity
      const patients = Array.from((storage as any).patients.values()).filter(
        (patient: any) => patient.userId === reflectionData.userId
      );
      
      if (patients.length > 0) {
        await storage.updatePatientActivity(patients[0].id);
      }
      
      res.json({ reflection });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create reflection" });
    }
  });

  // Get user reflections
  app.get("/api/users/:userId/reflections", async (req, res) => {
    try {
      const { userId } = req.params;
      const reflections = await storage.getReflectionsByUser(userId);
      res.json(reflections);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reflections" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
