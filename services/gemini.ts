import { GoogleGenAI, Type } from "@google/genai";
import { HookParams, GeneratedHook } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateHooks = async (params: HookParams): Promise<GeneratedHook[]> => {
  const modelId = "gemini-2.5-flash"; // Optimized for speed and basic text tasks

  const systemInstruction = `
    You are a viral content expert and god-level copywriter. 
    Your goal is to generate high-performance content hooks for social media videos.
    
    Rules:
    1. Hooks must be emotional, curiosity-building, and pattern-interrupting.
    2. Optimize strictly for the specified platform algorithm (e.g., TikTok needs fast pacing, LinkedIn needs professional hook).
    3. Strictly adhere to the requested language. If "Hinglish" is selected, mix Hindi and English naturally.
    4. Adapt tone to the specific age group.
    5. Output must be a JSON list of strings.
  `;

  const prompt = `
    Generate 10 viral hooks based on these parameters:
    Topic: ${params.topic}
    Category: ${params.category}
    Target Audience Age: ${params.ageGroup}
    Video Type: ${params.videoType}
    Platform: ${params.platform}
    Video Length: ${params.length}
    Language: ${params.language}

    The hooks should be punchy, viral-ready, and formatted for immediate use.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8, // High creativity
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING, description: "The hook text itself" },
              type: { type: Type.STRING, enum: ['emotional', 'curiosity', 'pattern-interrupt', 'viral'], description: "The psychological style of the hook" }
            },
            required: ["text", "type"]
          }
        }
      },
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from Gemini");

    const parsed = JSON.parse(jsonText);
    
    // Map to our internal type
    return parsed.map((item: any) => ({
      id: crypto.randomUUID(),
      text: item.text,
      type: item.type,
      timestamp: Date.now()
    }));

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};