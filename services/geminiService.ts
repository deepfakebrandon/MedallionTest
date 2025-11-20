import { GoogleGenAI } from "@google/genai";
import { API_KEY } from '../constants';

const ai = new GoogleGenAI({ apiKey: API_KEY });

export interface CoinConcept {
  name: string;
  obverseDescription: string;
  reverseDescription: string;
  materialSuggestion: string;
  slogan: string;
}

export const generateCoinConcept = async (theme: string): Promise<CoinConcept> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Design a souvenir coin for the following theme or location: "${theme}".
      
      Provide the output in standard JSON format with the following keys:
      - name: A catchy name for the coin.
      - obverseDescription: Visual details of the front side.
      - reverseDescription: Visual details of the back side.
      - materialSuggestion: Recommended metal (e.g., Brass, Copper, Gold-plated).
      - slogan: A short marketing slogan for this souvenir.
      
      Do not include markdown code blocks. Just the raw JSON string.`,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as CoinConcept;
  } catch (error) {
    console.error("Error generating coin concept:", error);
    throw error;
  }
};