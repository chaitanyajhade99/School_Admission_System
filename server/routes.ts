// server/routes.ts
import { Application, Request, Response } from "express";
import { sendPromptToGemini } from "./gemini";
import Applicant from "./models/Applicant";
import Admission from "./models/Admission";
import Fee from "./models/Fee";

export function registerApiRoutes(app: Application) {
  app.get("/api/health", (_, res: Response) => res.json({ ok: true }));

  // Applicants
    app.post("/api/applicants", async (req: Request, res: Response) => {
      try {
        console.log("Applicant payload received:", req.body);
        const doc = await Applicant.create(req.body);
        res.json(doc);
      } catch (err) {
        console.error("Applicant creation error:", err);
        if (err instanceof Error) {
          res.status(400).json({ error: err.message, stack: err.stack });
        } else {
          res.status(400).json({ error: "Unknown error", detail: err });
        }
      }
    });

  app.get("/api/applicants", async (_, res: Response) => {
    const docs = await Applicant.find().lean();
    res.json(docs);
  });

  // Admissions
  app.post("/api/admissions", async (req: Request, res: Response) => {
    try {
      const admission = await Admission.create(req.body);
      res.json(admission);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });
  app.get("/api/admissions", async (_, res: Response) => {
    const docs = await Admission.find().populate("applicantId").lean();
    res.json(docs);
  });

  // Fees
  app.post("/api/fees", async (req: Request, res: Response) => {
    try {
      const fee = await Fee.create(req.body);
      res.json(fee);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });
  app.get("/api/fees", async (_, res: Response) => {
    const docs = await Fee.find().lean();
    res.json(docs);
  });

  // Chat (Gemini)
  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const { prompt } = req.body;
      if (!prompt) return res.status(400).json({ error: "prompt required" });
      const reply = await sendPromptToGemini(prompt);
      res.json({ reply });
    } catch (err) {
      console.error("chat error", err);
      res.status(500).json({ error: (err as Error).message });
    }
  });

  // Example: replace with your static serving config if you build the client
}
