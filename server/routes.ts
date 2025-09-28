import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertStudentSchema, 
  insertApplicationSchema, 
  insertInquirySchema,
  insertChatLogSchema,
  updateApplicationSchema 
} from "@shared/schema";
import { generateSchoolAdmissionResponse, generateInquiryResponse } from "./gemini";

export async function registerRoutes(app: Express): Promise<Server> {
  // Schools routes
  app.get("/api/schools", async (req, res) => {
    try {
      const schools = await storage.getSchools();
      res.json(schools);
    } catch (error) {
      res.status(500).json({ message: "Failed to get schools" });
    }
  });

  app.get("/api/schools/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const school = await storage.getSchool(id);
      if (!school) {
        return res.status(404).json({ message: "School not found" });
      }
      res.json(school);
    } catch (error) {
      res.status(500).json({ message: "Failed to get school" });
    }
  });

  // Programs routes
  app.get("/api/programs", async (req, res) => {
    try {
      const { schoolId } = req.query;
      const programs = await storage.getPrograms(schoolId as string);
      res.json(programs);
    } catch (error) {
      res.status(500).json({ message: "Failed to get programs" });
    }
  });

  app.get("/api/programs/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const program = await storage.getProgram(id);
      if (!program) {
        return res.status(404).json({ message: "Program not found" });
      }
      res.json(program);
    } catch (error) {
      res.status(500).json({ message: "Failed to get program" });
    }
  });

  // Students routes
  app.get("/api/students", async (req, res) => {
    try {
      const students = await storage.getStudents();
      res.json(students);
    } catch (error) {
      res.status(500).json({ message: "Failed to get students" });
    }
  });

  app.post("/api/students", async (req, res) => {
    try {
      const validatedData = insertStudentSchema.parse(req.body);
      const student = await storage.createStudent(validatedData);
      res.status(201).json(student);
    } catch (error) {
      res.status(400).json({ message: "Invalid student data" });
    }
  });

  // Applications routes
  app.get("/api/applications", async (req, res) => {
    try {
      const { programId } = req.query;
      const applications = await storage.getApplications(programId as string);
      res.json(applications);
    } catch (error) {
      res.status(500).json({ message: "Failed to get applications" });
    }
  });

  app.post("/api/applications", async (req, res) => {
    try {
      const validatedData = insertApplicationSchema.parse(req.body);
      const application = await storage.createApplication(validatedData);
      res.status(201).json(application);
    } catch (error) {
      res.status(400).json({ message: "Invalid application data" });
    }
  });

  app.patch("/api/applications/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateApplicationSchema.parse(req.body);
      const application = await storage.updateApplication(id, validatedData);
      
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      res.status(400).json({ message: "Invalid application update data" });
    }
  });

  // Inquiries routes
  app.get("/api/inquiries", async (req, res) => {
    try {
      const inquiries = await storage.getInquiries();
      res.json(inquiries);
    } catch (error) {
      res.status(500).json({ message: "Failed to get inquiries" });
    }
  });

  app.post("/api/inquiries", async (req, res) => {
    try {
      const validatedData = insertInquirySchema.parse(req.body);
      const inquiry = await storage.createInquiry(validatedData);
      res.status(201).json(inquiry);
    } catch (error) {
      res.status(400).json({ message: "Invalid inquiry data" });
    }
  });

  // Chatbot routes
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, sessionId, context } = req.body;
      
      if (!message || !sessionId) {
        return res.status(400).json({ message: "Message and sessionId are required" });
      }

      // Generate AI response
      const botResponse = await generateSchoolAdmissionResponse(message, context);
      
      // Log the conversation
      await storage.createChatLog({
        sessionId,
        userMessage: message,
        botResponse: botResponse.message,
        userType: "visitor",
        metadata: { context, intent: botResponse.intent }
      });

      res.json(botResponse);
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ message: "Failed to process chat message" });
    }
  });

  app.get("/api/chat/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const chatLogs = await storage.getChatLogs(sessionId);
      res.json(chatLogs);
    } catch (error) {
      res.status(500).json({ message: "Failed to get chat history" });
    }
  });

  // AI-powered inquiry response generation (for admin use)
  app.post("/api/inquiries/:id/generate-response", async (req, res) => {
    try {
      const { id } = req.params;
      const inquiry = await storage.getInquiries();
      const targetInquiry = inquiry.find(i => i.id === id);
      
      if (!targetInquiry) {
        return res.status(404).json({ message: "Inquiry not found" });
      }

      const generatedResponse = await generateInquiryResponse(
        targetInquiry.subject, 
        targetInquiry.message
      );
      
      res.json({ suggestedResponse: generatedResponse });
    } catch (error) {
      res.status(500).json({ message: "Failed to generate response" });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "school-admission-api" });
  });

  const httpServer = createServer(app);
  return httpServer;
}