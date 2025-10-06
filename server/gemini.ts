import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

/**
 * sendPromptToGemini
 * Sends the prompt and returns the generated text.
 */
export async function sendPromptToGemini(prompt: string): Promise<string> {
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY (or GOOGLE_API_KEY) not configured");
  }
  const ai = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = ai.getGenerativeModel({ model: GEMINI_MODEL });
  
    // School-specific system prompt
    const systemPrompt = `You are an expert admission counselor for Greenwood Elementary Academy (Online).
  Only answer questions about this school, its admissions, tuition fees, application process, and requirements.

  - Application Fee: ₹500 (non-refundable)
  - Annual Tuition Fee: ₹75,000 (Kindergarten), ₹85,000 (Elementary)
  - Admission Period: October 1st to December 15th
  - Required Documents: Child's Birth Certificate, Previous year's report card (if applicable), Proof of Address (Aadhaar card or utility bill)
  - Contact: admissions@greenwood.edu
  - To apply, fill out the online application form on the website or in the chatbot.

  If the user asks about any other type of fee, service, or institution, politely say you can only answer about Greenwood Elementary Academy admissions.`;
  
    const resp = await model.generateContent(`${systemPrompt}\n\nUser: ${prompt}`);
  return resp.response.text() || "";
}
