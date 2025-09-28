import { 
  type School, 
  type Program, 
  type Student,
  type Application,
  type Inquiry,
  type ChatLog,
  type InsertSchool,
  type InsertProgram,
  type InsertStudent,
  type InsertApplication,
  type InsertInquiry,
  type InsertChatLog,
  type UpdateApplication
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Schools
  getSchool(id: string): Promise<School | undefined>;
  getSchools(): Promise<School[]>;
  createSchool(school: InsertSchool): Promise<School>;
  
  // Programs
  getPrograms(schoolId?: string): Promise<Program[]>;
  getProgram(id: string): Promise<Program | undefined>;
  createProgram(program: InsertProgram): Promise<Program>;
  
  // Students
  getStudents(): Promise<Student[]>;
  getStudent(id: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  
  // Applications
  getApplications(programId?: string): Promise<Application[]>;
  getApplication(id: string): Promise<Application | undefined>;
  createApplication(application: InsertApplication): Promise<Application>;
  updateApplication(id: string, updates: UpdateApplication): Promise<Application | undefined>;
  
  // Inquiries
  getInquiries(): Promise<Inquiry[]>;
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  
  // Chat Logs
  getChatLogs(sessionId?: string): Promise<ChatLog[]>;
  createChatLog(chatLog: InsertChatLog): Promise<ChatLog>;
}

export class MemStorage implements IStorage {
  private schools: Map<string, School>;
  private programs: Map<string, Program>;
  private students: Map<string, Student>;
  private applications: Map<string, Application>;
  private inquiries: Map<string, Inquiry>;
  private chatLogs: Map<string, ChatLog>;

  constructor() {
    this.schools = new Map();
    this.programs = new Map();
    this.students = new Map();
    this.applications = new Map();
    this.inquiries = new Map();
    this.chatLogs = new Map();
    
    // Initialize with sample data
    this.initSampleData();
  }

  private async initSampleData() {
    // Create sample school
    const school = await this.createSchool({
      name: "Greenwood Elementary Academy",
      description: "A premier elementary school dedicated to nurturing young minds through innovative learning approaches and character development.",
      address: "123 Education Lane, Springfield, ST 12345",
      phone: "(555) 123-4567",
      email: "admissions@greenwood-academy.edu",
      website: "https://greenwood-academy.edu",
      isActive: true,
    });
    
    // Create sample programs
    const kindergarten = await this.createProgram({
      schoolId: school.id,
      name: "Kindergarten Program",
      description: "Foundation learning program for ages 5-6 focusing on literacy, numeracy, and social skills.",
      grade: "K",
      capacity: 60,
      tuitionFee: 850000, // $8,500 in cents
      applicationDeadline: new Date('2024-03-15'),
      isActive: true,
    });
    
    const elementary = await this.createProgram({
      schoolId: school.id,
      name: "Elementary Program",
      description: "Comprehensive elementary education for grades 1-5 with STEM focus and arts integration.",
      grade: "1-5",
      capacity: 150,
      tuitionFee: 950000, // $9,500 in cents
      applicationDeadline: new Date('2024-02-28'),
      isActive: true,
    });
    
    // Create sample students
    const student1 = await this.createStudent({
      firstName: "Emma",
      lastName: "Johnson",
      email: null,
      phone: null,
      dateOfBirth: new Date('2018-05-15'),
      grade: "K",
      parentName: "Sarah Johnson",
      parentEmail: "sarah.johnson@email.com",
      parentPhone: "(555) 987-6543",
    });
    
    const student2 = await this.createStudent({
      firstName: "Liam",
      lastName: "Smith",
      email: null,
      phone: null,
      dateOfBirth: new Date('2016-08-22'),
      grade: "2",
      parentName: "Michael Smith",
      parentEmail: "michael.smith@email.com",
      parentPhone: "(555) 456-7890",
    });
    
    // Create sample applications
    await this.createApplication({
      studentId: student1.id,
      programId: kindergarten.id,
      status: "pending",
      notes: null,
      documents: null,
      reviewedAt: null,
      reviewedBy: null,
    });
    
    await this.createApplication({
      studentId: student2.id,
      programId: elementary.id,
      status: "under_review",
      notes: "Excellent academic record from previous school",
      documents: null,
      reviewedAt: null,
      reviewedBy: null,
    });
    
    // Create sample inquiries
    await this.createInquiry({
      name: "Jennifer Davis",
      email: "jennifer.davis@email.com",
      phone: "(555) 234-5678",
      subject: "Enrollment Information",
      message: "Hi, I'm interested in enrolling my 6-year-old daughter for the next academic year. Could you provide information about your kindergarten program and the application process?",
      status: "new",
      respondedAt: null,
    });
    
    await this.createInquiry({
      name: "Robert Wilson",
      email: "robert.wilson@email.com",
      phone: "(555) 345-6789",
      subject: "After School Programs",
      message: "Do you offer any after-school programs or extended care options? I work until 6 PM and would need childcare.",
      status: "responded",
      respondedAt: new Date(),
    });
  }

  // Schools
  async getSchool(id: string): Promise<School | undefined> {
    return this.schools.get(id);
  }

  async getSchools(): Promise<School[]> {
    return Array.from(this.schools.values()).filter(school => school.isActive);
  }

  async createSchool(insertSchool: InsertSchool): Promise<School> {
    const id = randomUUID();
    const school: School = {
      ...insertSchool,
      id,
      createdAt: new Date(),
    };
    this.schools.set(id, school);
    return school;
  }

  // Programs
  async getPrograms(schoolId?: string): Promise<Program[]> {
    const programs = Array.from(this.programs.values()).filter(program => program.isActive);
    if (schoolId) {
      return programs.filter(program => program.schoolId === schoolId);
    }
    return programs;
  }

  async getProgram(id: string): Promise<Program | undefined> {
    return this.programs.get(id);
  }

  async createProgram(insertProgram: InsertProgram): Promise<Program> {
    const id = randomUUID();
    const program: Program = {
      ...insertProgram,
      id,
      createdAt: new Date(),
    };
    this.programs.set(id, program);
    return program;
  }

  // Students
  async getStudents(): Promise<Student[]> {
    return Array.from(this.students.values());
  }

  async getStudent(id: string): Promise<Student | undefined> {
    return this.students.get(id);
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const id = randomUUID();
    const student: Student = {
      ...insertStudent,
      id,
      createdAt: new Date(),
    };
    this.students.set(id, student);
    return student;
  }

  // Applications
  async getApplications(programId?: string): Promise<Application[]> {
    const applications = Array.from(this.applications.values());
    if (programId) {
      return applications.filter(app => app.programId === programId);
    }
    return applications;
  }

  async getApplication(id: string): Promise<Application | undefined> {
    return this.applications.get(id);
  }

  async createApplication(insertApplication: InsertApplication): Promise<Application> {
    const id = randomUUID();
    const application: Application = {
      ...insertApplication,
      id,
      submittedAt: new Date(),
      createdAt: new Date(),
    };
    this.applications.set(id, application);
    return application;
  }

  async updateApplication(id: string, updates: UpdateApplication): Promise<Application | undefined> {
    const application = this.applications.get(id);
    if (!application) return undefined;
    
    const updated = { ...application, ...updates };
    if (updates.status && updates.status !== application.status) {
      updated.reviewedAt = new Date();
    }
    this.applications.set(id, updated);
    return updated;
  }

  // Inquiries
  async getInquiries(): Promise<Inquiry[]> {
    return Array.from(this.inquiries.values());
  }

  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const id = randomUUID();
    const inquiry: Inquiry = {
      ...insertInquiry,
      id,
      createdAt: new Date(),
    };
    this.inquiries.set(id, inquiry);
    return inquiry;
  }

  // Chat Logs
  async getChatLogs(sessionId?: string): Promise<ChatLog[]> {
    const logs = Array.from(this.chatLogs.values());
    if (sessionId) {
      return logs.filter(log => log.sessionId === sessionId);
    }
    return logs;
  }

  async createChatLog(insertChatLog: InsertChatLog): Promise<ChatLog> {
    const id = randomUUID();
    const chatLog: ChatLog = {
      ...insertChatLog,
      id,
      timestamp: new Date(),
    };
    this.chatLogs.set(id, chatLog);
    return chatLog;
  }
}

export const storage = new MemStorage();