import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTaskSchema, updateTaskSchema, insertFamilyMemberSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get default household (for demo purposes, using first household)
  app.get("/api/household", async (req, res) => {
    try {
      const households = Array.from((storage as any).households.values());
      const household = households[0];
      if (!household) {
        return res.status(404).json({ message: "No household found" });
      }
      res.json(household);
    } catch (error) {
      res.status(500).json({ message: "Failed to get household" });
    }
  });

  // Family members routes
  app.get("/api/family/:householdId", async (req, res) => {
    try {
      const { householdId } = req.params;
      const members = await storage.getFamilyMembers(householdId);
      res.json(members);
    } catch (error) {
      res.status(500).json({ message: "Failed to get family members" });
    }
  });

  app.post("/api/family", async (req, res) => {
    try {
      const validatedData = insertFamilyMemberSchema.parse(req.body);
      const member = await storage.createFamilyMember(validatedData);
      res.status(201).json(member);
    } catch (error) {
      res.status(400).json({ message: "Invalid family member data" });
    }
  });

  // Tasks routes
  app.get("/api/tasks/:householdId", async (req, res) => {
    try {
      const { householdId } = req.params;
      const tasks = await storage.getTasks(householdId);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to get tasks" });
    }
  });

  app.get("/api/tasks/assignee/:assigneeId", async (req, res) => {
    try {
      const { assigneeId } = req.params;
      const tasks = await storage.getTasksByAssignee(assigneeId);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to get tasks for assignee" });
    }
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const validatedData = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(validatedData);
      res.status(201).json(task);
    } catch (error) {
      res.status(400).json({ message: "Invalid task data" });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateTaskSchema.parse(req.body);
      const task = await storage.updateTask(id, validatedData);
      
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }
      
      res.json(task);
    } catch (error) {
      res.status(400).json({ message: "Invalid task update data" });
    }
  });

  app.post("/api/tasks/:id/complete", async (req, res) => {
    try {
      const { id } = req.params;
      const { completedBy } = req.body;
      
      if (!completedBy) {
        return res.status(400).json({ message: "completedBy is required" });
      }
      
      const task = await storage.completeTask(id, completedBy);
      
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }
      
      res.json(task);
    } catch (error) {
      res.status(500).json({ message: "Failed to complete task" });
    }
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteTask(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Task not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete task" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
