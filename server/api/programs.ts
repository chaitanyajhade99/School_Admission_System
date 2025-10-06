// server/api/programs.ts
import { Request, Response } from "express";

export const programs = [
  {
    id: "kindergarten",
    name: "Kindergarten Program",
    grade: "K",
    description: "Foundation learning for ages 5-6 focusing on literacy, numeracy, and social skills",
    tuition: 75000,
    currency: "INR",
    features: ["Small class sizes", "Play-based learning", "Experienced teachers"],
  },
  {
    id: "elementary",
    name: "Elementary Program",
    grade: "1-5",
    description: "Comprehensive education with STEM focus and arts integration",
    tuition: 85000,
    currency: "INR",
    features: ["STEM curriculum", "Arts integration", "Advanced learning"],
  },
];

export function getPrograms(req: Request, res: Response) {
  res.json(programs);
}
