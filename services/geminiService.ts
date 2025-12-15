import { GoogleGenAI } from "@google/genai";
import { CompanyInfo, GroundingSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const findManufacturers = async (
  product: string, 
  location: string
): Promise<{ companies: CompanyInfo[]; sources: GroundingSource[] }> => {
  
  // We simulate the "Dork" logic by asking Gemini to use its internal search tool effectively.
  // We cannot use responseMimeType: 'application/json' when tools are present, so we ask for a code block.
  const prompt = `
    I need to find manufacturers, suppliers, or firms for "${product}" in "${location}".
    
    Please perform a deep Google Search to find real companies. 
    Simulate the intent of advanced search queries (Google Dorks) to find lists of companies, official websites, and directory listings.
    
    Extract the following details for at least 5-10 relevant companies if possible:
    1. Company Name
    2. Website URL (Official site preferred)
    3. Email Address (if publicly available)
    4. Phone Number (if publicly available)
    5. Location/City
    6. A very brief 5-word description of what they do.

    Format your response strictly as a JSON array inside a Markdown code block like this:
    \`\`\`json
    [
      {
        "name": "Company Name",
        "website": "https://...",
        "email": "contact@...",
        "phone": "+1 555...",
        "location": "City, Country",
        "description": "Manufacturer of..."
      }
    ]
    \`\`\`

    If a field is not found, use null. Ensure the JSON is valid.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // responseMimeType: "application/json" // Not supported with tools currently in this SDK version context
      }
    });

    const text = response.text || "";
    
    // Extract JSON from markdown block
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/) || [null, text];
    let jsonStr = jsonMatch[1] || "[]";
    
    // Cleanup if the model added extra text outside the block
    if (jsonStr.trim().startsWith('[') === false) {
       // Fallback simple extraction if regex failed to capture just the array
       const startIndex = text.indexOf('[');
       const endIndex = text.lastIndexOf(']');
       if (startIndex !== -1 && endIndex !== -1) {
           jsonStr = text.substring(startIndex, endIndex + 1);
       }
    }

    let companies: CompanyInfo[] = [];
    try {
      companies = JSON.parse(jsonStr);
    } catch (e) {
      console.error("Failed to parse JSON response:", jsonStr);
      throw new Error("Failed to parse the AI response. Please try again.");
    }

    // Extract grounding metadata (sources)
    const sources: GroundingSource[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    chunks.forEach((chunk: any) => {
      if (chunk.web) {
        sources.push({
          title: chunk.web.title,
          uri: chunk.web.uri
        });
      }
    });

    return { companies, sources };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};