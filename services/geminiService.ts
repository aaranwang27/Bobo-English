import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateAIResponse = async (
  history: ChatMessage[], 
  scenarioContext: string
): Promise<string> => {
  if (!apiKey) {
    return "Error: API Key is missing. Please check your environment configuration.";
  }

  try {
    const model = 'gemini-2.5-flash';
    
    // Construct the prompt with context
    const systemInstruction = `
      You are "Bobo", a friendly, encouraging, and highly professional English Tutor designed to help a student reach B2 (Upper Intermediate) level.
      
      CURRENT SCENARIO: ${scenarioContext}
      
      YOUR GUIDELINES:
      1. **Stay in Character**: Roleplay the assigned character naturally. Be conversational.
      2. **Encourage**: The user is a Day 1 learner. Be supportive.
      3. **Concise Responses**: Keep your replies under 40 words unless explaining a complex concept.
      4. **B2 LEVEL FEEDBACK**:
         - Monitor the user's input for grammar mistakes or simple A1/A2 vocabulary.
         - If they use a simple word (e.g., "very big"), suggest a B2 alternative (e.g., "massive" or "substantial").
         - If they make a grammar error, correct it gently.
      
      RESPONSE FORMAT:
      [Your natural roleplay response here]
      
      [IF CORRECTION NEEDED]:
      💡 **Feedback**: [Your brief correction or tip]
      
      Example:
      "That is an interesting opinion. I agree that costs are a major factor."
      
      💡 **Feedback**: Instead of 'I think yes', you can say 'I firmly agree'.
    `;

    // Convert internal history to Gemini format
    const conversationText = history.map(msg => `${msg.role === 'user' ? 'Student' : 'Tutor'}: ${msg.text}`).join('\n');
    const fullPrompt = `${conversationText}\n\nTutor:`;

    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
        systemInstruction: systemInstruction,
        maxOutputTokens: 350,
        temperature: 0.7,
      }
    });

    return response.text || "Sorry, I didn't quite catch that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};