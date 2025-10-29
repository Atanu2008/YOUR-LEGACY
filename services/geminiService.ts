import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import { GeneratedImage } from "../types";

const MODEL_NAME = 'gemini-2.5-flash-image';

const getAiClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API_KEY environment variable is not set.");
    }
    return new GoogleGenAI({ apiKey });
}

const generateSingleImage = async (
    ai: GoogleGenAI,
    base64Image: string,
    mimeType: string,
    currentAge: number,
    futureAge: number,
    name: string
): Promise<string> => {
    const prompt = `
    You are an advanced multimodal image generation system specialized in future age progression.
    Your task is to take the provided image of a person named ${name}, who is currently ${currentAge} years old, and generate a hyper-realistic future version of them at age ${futureAge}.
    
    CRITICAL INSTRUCTIONS:
    1.  **Identity Preservation:** The generated image MUST preserve the person's core facial structure, features, and unique identity. It should look like the same person, just older.
    2.  **Realistic Aging:** Apply natural, biologically accurate aging patterns based on the visible physical traits. This includes progressive wrinkles, subtle skin texture changes, gradual and natural hair graying, and minor changes in facial volume.
    3.  **Ethnicity & Gender Accuracy:** Automatically detect and maintain the person's gender and ethnicity-faithful appearance from the uploaded image. Do not alter these characteristics.
    4.  **Studio Quality:** The output must be a high-quality portrait. Use bright, realistic studio lighting to enhance clarity and sharpness.
    5.  **Background Replacement:** Completely remove the original background and replace it with a soft, blurred, neutral-colored studio backdrop. This is mandatory.
    6.  **Framing:** The image should be a portrait or half-body shot.
    
    STRICT PROHIBITIONS:
    -   NO exaggeration, distortion, or caricature of features.
    -   NO addition of scars, diseases, or any harmful traits.
    -   NO sexualized, inappropriate, or stereotypical transformations.
    -   NO text, watermarks, or logos on the image.
    `;

    const imagePart = {
        inlineData: {
            data: base64Image,
            mimeType: mimeType,
        },
    };

    const textPart = { text: prompt };

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: { parts: [imagePart, textPart] },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        
        const firstPart = response.candidates?.[0]?.content?.parts?.[0];
        if (firstPart && 'inlineData' in firstPart && firstPart.inlineData) {
            return firstPart.inlineData.data;
        } else {
            throw new Error('No image data found in the API response.');
        }

    } catch (error) {
        console.error(`Error generating image for age ${futureAge}:`, error);
        throw new Error(`Failed to generate image for age ${futureAge}. The model may have refused the request due to safety policies or other issues.`);
    }
};

export const generateFutureImages = async (
  base64Image: string,
  mimeType: string,
  currentAge: number,
  name: string,
  onProgress: (progress: number) => void
): Promise<GeneratedImage[]> => {
    const ai = getAiClient();
    const ageIncrements = [10, 20, 30, 40, 50];
    const generatedImages: GeneratedImage[] = [];

    for (let i = 0; i < ageIncrements.length; i++) {
        const futureAge = currentAge + ageIncrements[i];
        onProgress(((i + 1) / (ageIncrements.length + 1)) * 100);
        
        console.log(`Generating image for age: ${futureAge}`);
        const generatedBase64 = await generateSingleImage(ai, base64Image, mimeType, currentAge, futureAge, name);
        
        generatedImages.push({
            age: futureAge,
            src: `data:image/png;base64,${generatedBase64}`,
        });
    }
    
    onProgress(100);
    return generatedImages;
};
