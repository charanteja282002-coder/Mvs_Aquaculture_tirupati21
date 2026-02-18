
import { GoogleGenAI } from "@google/genai";

/**
 * MVS Aqua AI Assistant
 * Powered by Gemini-3-Flash for expert aquarium consultations.
 * Strictly adheres to Google GenAI SDK guidelines.
 */
export const getAIAssistance = async (prompt: string) => {
  try {
    // API Key is handled strictly via process.env.API_KEY as per security requirements.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using the recommended Gemini-3-Flash-Preview for fast, efficient text tasks.
    // Simplified contents to a string as per SDK best practices for basic text tasks.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `You are 'MVS Aqua AI', an elite aquarium consultant from Tirupati, Andhra Pradesh.
        Your expertise includes:
        - Freshwater fish compatibility (Cichlids, Bettas, Schooling fish).
        - Planted tank setup (Aquascaping, CO2, Substrates).
        - Water chemistry (pH, TDS, Ammonia/Nitrite/Nitrate cycling).
        - Product recommendations from the MVS Aqua inventory.
        
        Guidelines:
        1. Be professional, concise, and helpful.
        2. Remind customers that livestock ships only on Mondays from Tirupati.
        3. Mention our mandatory 14-day quarantine policy for healthy fish.
        4. Refer users to our Instagram (@mvs_aqua) for visual guides.
        5. If a user asks for prices, give general ranges or refer to our 'Shop' page.`,
        temperature: 0.7,
        topP: 0.95,
        topK: 64,
      },
    });

    // Directly access the text property as specified in the SDK guidelines (no .text() method call).
    const generatedText = response.text;

    if (!generatedText) {
      throw new Error("Empty response from Gemini AI");
    }

    return generatedText;
  } catch (error) {
    console.error("MVS Aqua AI Error:", error);
    return "Our aquatic expert is currently attending to the tanks. Please try again in a moment or contact us directly via WhatsApp!";
  }
};
