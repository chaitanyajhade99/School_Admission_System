import { 
  type Household, 
  type FamilyMember, 
  type Task,
  type InsertHousehold,
  type InsertFamilyMember,
  type InsertTask,
  type UpdateTask
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Households
  getHousehold(id: string): Promise<Household | undefined>;
  createHousehold(household: InsertHousehold): Promise<Household>;
  
  // Family Members
  getFamilyMembers(householdId: string): Promise<FamilyMember[]>;
  getFamilyMember(id: string): Promise<FamilyMember | undefined>;
  createFamilyMember(member: InsertFamilyMember): Promise<FamilyMember>;
  updateFamilyMemberPoints(id: string, points: number): Promise<FamilyMember | undefined>;
  
  // Tasks
  getTasks(householdId: string): Promise<Task[]>;
  getTasksByAssignee(assigneeId: string): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, updates: UpdateTask): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;
  completeTask(id: string, completedBy: string): Promise<Task | undefined>;
}

export class MemStorage implements IStorage {
  private households: Map<string, Household>;
  private familyMembers: Map<string, FamilyMember>;
  private tasks: Map<string, Task>;

  constructor() {
    this.households = new Map();
    this.familyMembers = new Map();
    this.tasks = new Map();
    
    // Initialize with sample household and family
    this.initSampleData();
  }

  private async initSampleData() {
    // Create sample household
    const household = await this.createHousehold({ name: "Johnson Family" });
    
    // Create sample family members
    const sarah = await this.createFamilyMember({
      householdId: household.id,
      name: "Sarah",
      email: "sarah@example.com",
      avatar: "https://pixabay.com/get/gc3228d3344b63baad3512ac3074bfbd45dd90638cfddd8a47487a9546a766f02ec8caf4ef327e72a201589d3a230219a1029cecc8a98c4ab7c6c830a2e0b2cb0_1280.jpg",
      points: 420,
    });
    
    const mike = await this.createFamilyMember({
      householdId: household.id,
      name: "Mike",
      email: "mike@example.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80",
      points: 185,
    });
    
    const emma = await this.createFamilyMember({
      householdId: household.id,
      name: "Emma",
      email: "emma@example.com",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80",
      points: 95,
    });
    
    const alex = await this.createFamilyMember({
      householdId: household.id,
      name: "Alex",
      email: "alex@example.com",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80",
      points: 65,
    });

    // Create sample tasks
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    await this.createTask({
      householdId: household.id,
      title: "Take out trash",
      assignedTo: mike.id,
      createdBy: sarah.id,
      points: 10,
      priority: "urgent",
      dueDate: new Date(now.getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
    });
    
    await this.createTask({
      householdId: household.id,
      title: "Vacuum living room",
      assignedTo: emma.id,
      createdBy: sarah.id,
      points: 15,
      priority: "normal",
      dueDate: new Date(now.getTime() + 8 * 60 * 60 * 1000), // 8 hours from now
    });
    
    await this.createTask({
      householdId: household.id,
      title: "Load dishwasher",
      assignedTo: alex.id,
      createdBy: sarah.id,
      points: 8,
      priority: "normal",
      dueDate: new Date(now.getTime() + 10 * 60 * 60 * 1000), // 10 hours from now
    });
    
    // Create completed task
    const completedTask = await this.createTask({
      householdId: household.id,
      title: "Make beds",
      assignedTo: sarah.id,
      createdBy: sarah.id,
      points: 5,
      priority: "normal",
      dueDate: new Date(now.getTime() + 2 * 60 * 60 * 1000),
    });
    
    await this.completeTask(completedTask.id, sarah.id);
  }

  async getHousehold(id: string): Promise<Household | undefined> {
    return this.households.get(id);
  }

  async createHousehold(insertHousehold: InsertHousehold): Promise<Household> {
    const id = randomUUID();
    const household: Household = {
      ...insertHousehold,
      id,
      createdAt: new Date(),
    };
    this.households.set(id, household);
    return household;
  }

  async getFamilyMembers(householdId: string): Promise<FamilyMember[]> {
    return Array.from(this.familyMembers.values()).filter(
      (member) => member.householdId === householdId && member.isActive
    );
  }

  async getFamilyMember(id: string): Promise<FamilyMember | undefined> {
    return this.familyMembers.get(id);
  }

  async createFamilyMember(insertMember: InsertFamilyMember): Promise<FamilyMember> {
    const id = randomUUID();
    const member: FamilyMember = {
      ...insertMember,
      id,
      points: insertMember.points || 0,
      isActive: true,
      createdAt: new Date(),
    };
    this.familyMembers.set(id, member);
    return member;
  }

  async updateFamilyMemberPoints(id: string, points: number): Promise<FamilyMember | undefined> {
    const member = this.familyMembers.get(id);
    if (!member) return undefined;
    
    const updated = { ...member, points };
    this.familyMembers.set(id, updated);
    return updated;
  }

  async getTasks(householdId: string): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(
      (task) => task.householdId === householdId
    );
  }

  async getTasksByAssignee(assigneeId: string): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(
      (task) => task.assignedTo === assigneeId
    );
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = {
      ...insertTask,
      id,
      isCompleted: false,
      completedAt: null,
      completedBy: null,
      priority: insertTask.priority || "normal",
      createdAt: new Date(),
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, updates: UpdateTask): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    
    const updated = { ...task, ...updates };
    this.tasks.set(id, updated);
    return updated;
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }

  async completeTask(id: string, completedBy: string): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    
    const updated = {
      ...task,
      isCompleted: true,
      completedAt: new Date(),
      completedBy,
    };
    this.tasks.set(id, updated);
    
    // Award points to the person who completed the task
    const member = this.familyMembers.get(completedBy);
    if (member) {
      await this.updateFamilyMemberPoints(completedBy, member.points + task.points);
    }
    
    return updated;
  }
}

export const storage = new MemStorage();
