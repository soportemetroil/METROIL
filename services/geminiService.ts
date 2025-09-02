
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const PROMPT = `
Generate a friendly, futuristic humanoid mascot for a high-precision calibration software.
The mascot's design should subtly incorporate visual elements from metrology, such as the fine lines of a digital caliper, the glowing precision of a laser measurement tool, or the balanced aesthetic of a weighing scale.
The mascot should look intelligent, reliable, and approachable.
It must be rendered in a clean, modern vector art style, suitable for a software logo or brand character.
The background should be a simple, clean, solid light grey to emphasize the character. Do not use a white background.
The mascot should be centered and fill most of the frame.
`;

export async function generateMascotImage(): Promise<string> {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: PROMPT,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/png',
        aspectRatio: '16:9',
      },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error("API did not return any images.");
    }
    
    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/png;base64,${base64ImageBytes}`;

  } catch (error) {
    console.error("Error generating image with Gemini:", error);
    throw new Error("Failed to generate image.");
  }
}
