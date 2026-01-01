
import { GoogleGenAI, Type } from "@google/genai";

export const handler = async (event: any) => {
  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  try {
    const { topic } = JSON.parse(event.body || "{}");
    
    if (!topic) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Video topic is required" }),
      };
    }

    // Access the API key from Netlify's secure environment variables
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("Server configuration error: API_KEY is missing.");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{
        parts: [{
          text: `Act as a viral YouTube growth strategist. Generate 10 highly engaging, SEO-optimized YouTube Shorts titles for a video about: "${topic}". 
    
Guidelines:
1. Use curiosity gaps and hooks.
2. Keep them short (under 60 characters).
3. Include 1 relevant emoji in each.
4. Categorize each title with a strategy (e.g., "The Cliffhanger", "The Secret", "The Result").
5. Ensure they are designed for high CTR in the Shorts feed.`
        }]
      }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titles: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING, description: "The actual title text" },
                  strategy: { type: Type.STRING, description: "The psychological hook strategy used" }
                },
                required: ["text", "strategy"]
              }
            }
          },
          required: ["titles"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("The AI returned an empty response.");
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: resultText,
    };
  } catch (error: any) {
    console.error("Netlify Function Error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: "Failed to generate titles", 
        details: error.message 
      }),
    };
  }
};
