import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const getFFNostalgiaResponse = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are a Free Fire historian. You know everything about the game's history, especially the 'Old Free Fire' era (2017-2019). You talk with passion and nostalgia. Mention specific details like the old lobby music, the original characters Adam and Eve, the first Elite Pass (Sakura), and the old Bermuda map locations like Peak and Bimasakti Strip before they were changed. Keep responses concise and engaging.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The memory bank is a bit fuzzy right now... (Error connecting to AI)";
  }
};
