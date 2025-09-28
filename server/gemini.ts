import { GoogleGenAI } from "@google/genai";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

// This API key is from Gemini Developer API Key, not vertex AI API Key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface ChatbotResponse {
  message: string;
  intent?: string;
  suggestedActions?: string[];
}

export async function generateSchoolAdmissionResponse(
  userMessage: string,
  context?: {
    programName?: string;
    grade?: string;
    inquiryType?: string;
  }
): Promise<ChatbotResponse> {
  try {
    const systemPrompt = `You are an AI assistant for Greenwood Elementary Academy, a premier elementary school. 
    You help prospective families with admissions questions, program information, and general inquiries.
    
    School Information:
    - Name: Greenwood Elementary Academy
    - Grades: K-5 
    - Programs: Kindergarten Program (K) and Elementary Program (1-5)
    - Kindergarten tuition: $8,500/year
    - Elementary tuition: $9,500/year
    - Application deadline: February 28th for Elementary, March 15th for Kindergarten
    - Address: 123 Education Lane, Springfield, ST 12345
    - Phone: (555) 123-4567
    - Email: admissions@greenwood-academy.edu
    - Features: STEM focus, arts integration, small class sizes, experienced teachers
    
    Guidelines:
    - Be helpful, friendly, and professional
    - Provide accurate information about admissions, programs, and school policies
    - If you don't know specific details, direct them to contact the admissions office
    - Encourage families to schedule tours or info sessions
    - Always be encouraging about their child's potential success
    - Keep responses concise but informative
    
    Respond naturally as a helpful school representative.`;

    const fullPrompt = context 
      ? `${systemPrompt}\n\nContext: ${JSON.stringify(context)}\n\nUser question: ${userMessage}`
      : `${systemPrompt}\n\nUser question: ${userMessage}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
      },
      contents: userMessage,
    });

    const botMessage = response.text || "I'm sorry, I'm having trouble responding right now. Please contact our admissions office at (555) 123-4567 for assistance.";

    // Determine intent and suggested actions based on the response
    let intent: string | undefined;
    let suggestedActions: string[] = [];

    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('application') || lowerMessage.includes('apply')) {
      intent = 'application_inquiry';
      suggestedActions = ['View Application Requirements', 'Download Application Form', 'Schedule Tour'];
    } else if (lowerMessage.includes('tuition') || lowerMessage.includes('cost') || lowerMessage.includes('fee')) {
      intent = 'tuition_inquiry';
      suggestedActions = ['View Tuition Details', 'Financial Aid Information', 'Payment Plans'];
    } else if (lowerMessage.includes('tour') || lowerMessage.includes('visit')) {
      intent = 'tour_request';
      suggestedActions = ['Schedule Tour', 'Virtual Tour', 'Contact Admissions'];
    } else if (lowerMessage.includes('program') || lowerMessage.includes('curriculum')) {
      intent = 'program_inquiry';
      suggestedActions = ['View Programs', 'Academic Calendar', 'Schedule Meeting'];
    } else {
      intent = 'general_inquiry';
      suggestedActions = ['Contact Admissions', 'School Website', 'Schedule Call'];
    }

    return {
      message: botMessage,
      intent,
      suggestedActions
    };
  } catch (error) {
    console.error('Gemini AI Error:', error);
    return {
      message: "I apologize, but I'm experiencing technical difficulties. Please contact our admissions office directly at (555) 123-4567 or admissions@greenwood-academy.edu for immediate assistance.",
      intent: 'error',
      suggestedActions: ['Contact Admissions', 'Try Again Later']
    };
  }
}

export async function generateInquiryResponse(inquirySubject: string, inquiryMessage: string): Promise<string> {
  try {
    const systemPrompt = `You are writing a professional email response for Greenwood Elementary Academy's admissions office. 
    Generate a helpful, warm, and informative response to the parent's inquiry. 
    Include relevant school information and encourage next steps like scheduling a tour or meeting.
    
    School Information:
    - Greenwood Elementary Academy (K-5)
    - STEM focus with arts integration
    - Small class sizes, experienced teachers
    - Tuition: K: $8,500/year, 1-5: $9,500/year
    - Contact: (555) 123-4567, admissions@greenwood-academy.edu
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
      },
      contents: `Subject: ${inquirySubject}\n\nMessage: ${inquiryMessage}`,
    });

    return response.text || "Thank you for your inquiry. We'll get back to you soon!";
  } catch (error) {
    console.error('Error generating inquiry response:', error);
    return "Thank you for your interest in Greenwood Elementary Academy. We'll review your inquiry and respond within 24 hours.";
  }
}