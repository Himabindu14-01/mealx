import { GoogleGenAI } from "@google/genai";
import { FoodSafetyData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const checkFoodSafety = async (
  foodType: string,
  data: FoodSafetyData
): Promise<string> => {
  try {
    const prompt = `
      Act as a food safety expert. Evaluate the risk of the following food donation.
      Food: ${foodType}
      Cooked At: ${new Date(data.cookedTime).toLocaleString()}
      Current Temp: ${data.temperature}°C
      Storage: ${data.storageMethod}
      
      Current Time: ${new Date().toLocaleString()}

      Provide a 1-sentence risk assessment. Start with "SAFE:", "WARNING:", or "UNSAFE:".
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate safety assessment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI safety check unavailable.";
  }
};
