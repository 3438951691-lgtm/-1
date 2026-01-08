import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateAsukaArt = async (promptDetails: string): Promise<string> => {
  try {
    const ai = getClient();
    
    // Construct a specialized prompt for consistency
    const fullPrompt = `Anime style illustration of Asuka Langley Soryu from Neon Genesis Evangelion. 
    High quality, detailed, vibrant colors, cell shaded style. 
    The user has provided the following scene description (it may be in Chinese, please interpret it for the image): ${promptDetails}. 
    She should look slightly tsundere (haughty but cute) or confident.
    Masterpiece, 4k resolution.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          { text: fullPrompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: "1K"
        }
      }
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image generated.");
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    throw error;
  }
};