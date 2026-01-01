
import { TitleGenerationResponse } from "../types";

/**
 * Calls the secure Netlify serverless function to generate titles.
 * This ensures the API Key remains hidden on the server.
 */
export const generateShortsTitles = async (topic: string): Promise<TitleGenerationResponse> => {
  try {
    const response = await fetch("/.netlify/functions/generate-titles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ topic }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      if (response.status === 429) {
        throw new Error("The daily limit has been reached. Please try again tomorrow.");
      }
      
      throw new Error(errorData.error || `Server responded with ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.titles || !Array.isArray(data.titles)) {
      throw new Error("Received an unexpected response format from the server.");
    }

    return data as TitleGenerationResponse;
  } catch (error: any) {
    console.error("Service Error:", error);
    throw error;
  }
};
