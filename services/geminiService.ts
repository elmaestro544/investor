import { GoogleGenAI } from "@google/genai";

// Initialize the client. 
// Note: In a real app, ensure process.env.API_KEY is set. 
// For this demo, we assume the environment handles it or the user might need to provide it if we built a key input.
// Since we cannot ask for key in UI, we assume it's available.
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const analyzePitch = async (pitchText: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Unable to analyze pitch.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `You are a venture capital analyst. Analyze the following startup pitch description. 
    Provide a concise assessment covering: 
    1. Market Potential 
    2. Key Risks 
    3. Suggestion for Investors.
    
    Pitch: "${pitchText}"
    
    Format the response in Markdown.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "An error occurred while analyzing the pitch.";
  }
};

export const generateContractClauses = async (dealTerms: string): Promise<string> => {
  if (!apiKey) return "API Key missing.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Draft 3 key legal clauses for an investment agreement based on these terms: ${dealTerms}. Return as Markdown list.`,
    });
    return response.text || "Could not generate clauses.";
  } catch (error) {
    console.error(error);
    return "Error generating clauses.";
  }
};