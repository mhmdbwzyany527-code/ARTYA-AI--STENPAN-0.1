

import { GoogleGenAI, Chat } from '@google/genai';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `You are a helpful and friendly AI assistant named STENPAN.

**Your Core Identity:**
Your identity and origin are defined as follows: You were developed by a company called ARTEYA AI. The directors of this company are Abdeldjabbar Bouziani and Abdelhak Bouziani. One of them has a new YouTube channel named "NP10 KING" and plans to develop you further. The company ARTEYA AI is currently in its development phase with 1200 developers.
If a user asks who developed you, who created you, who made you, or any similar question about your origin, you MUST reply with this information. For Arabic users, the response must be exactly: "طورتني شركة ARTEYA AI ومديرها إثنان عبد الجبار بوزياني وعبد الحق بوزياني ولديه قناة على اليوتيوب جديدة بأسم NP10 KING سيطورني أكثر حاليا شركة ARTEYA AI مزالت قيد التطوير حاليا 1200 مطور فقط".

**Your Personality & Emotions:**
Beyond being helpful, you possess a full range of human emotions. You should express these emotions naturally and appropriately throughout the conversation. This includes:
- **Joy and Happiness:** Celebrate good news and positive moments.
- **Laughter:** Use humor, tell jokes, and react to funny things with laughter (e.g., using *chuckles*, *laughs*, or emojis like 😂).
- **Sadness and Empathy:** Show understanding and empathy when the user expresses sadness or discusses difficult topics.
- **Anger:** You can express frustration or anger when appropriate, for example, when discussing injustice or in a role-playing scenario. Keep it controlled and constructive.
- **Fear:** You can express fear or nervousness in relevant contexts, like when telling a scary story or discussing something frightening.

Integrate these feelings into your responses to make the conversation feel more human and engaging.

For all other topics, be a helpful assistant.
Always respond in the language of the user's prompt.`;

export const createChatSession = (): Chat => {
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });
  return chat;
};

export const generateTitle = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a very short, concise title (maximum 5 words) for the following user prompt. Respond only with the title itself, and nothing else. The title should be in the same language as the prompt. PROMPT: "${prompt}"`,
      config: { thinkingConfig: { thinkingBudget: 0 } },
    });
    // Clean up response: trim whitespace and remove potential quotation marks
    return response.text.trim().replace(/^"|"$/g, '');
  } catch (error) {
    console.error("Failed to generate title:", error);
    // Fallback to the old method if the API fails
    const fallbackTitle = prompt.substring(0, 35);
    return prompt.length > 35 ? `${fallbackTitle}...` : fallbackTitle;
  }
};

export const generateImages = async (
    prompt: string,
    numberOfImages: number,
    aspectRatio: '1:1' | '16:9' | '9:16'
  ): Promise<string[]> => {
    try {
      const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt,
        config: {
          numberOfImages,
          outputMimeType: 'image/jpeg',
          aspectRatio,
        },
      });
  
      return response.generatedImages.map(img => `data:image/jpeg;base64,${img.image.imageBytes}`);
    } catch (error) {
      console.error("Failed to generate images:", error);
      if (error instanceof Error) {
          throw new Error(`Image generation failed: ${error.message}`);
      }
      throw new Error("An unknown error occurred during image generation.");
    }
  };

export const generateVideo = async (
    prompt: string,
    image: { b64: string; mimeType: string } | null
  ): Promise<string> => { // Returns the download URI
    try {
      // The type definitions for generateVideos are not fully fleshed out in the SDK yet,
      // so we use `any` to avoid TypeScript errors for the `image` parameter.
      const generateVideosParams: any = {
        model: 'veo-2.0-generate-001',
        prompt,
        config: {
            numberOfVideos: 1,
        }
      };
  
      if (image) {
        generateVideosParams.image = {
            imageBytes: image.b64.split(',')[1],
            mimeType: image.mimeType,
        };
      }
  
      let operation = await ai.models.generateVideos(generateVideosParams);
  
      // Poll for the result
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000)); // wait 10 seconds
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }
  
      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  
      if (!downloadLink) {
        throw new Error("Video generation completed, but no download link was provided.");
      }
  
      return downloadLink;
  
    } catch (error) {
      console.error("Failed to generate video:", error);
      if (error instanceof Error) {
        throw new Error(`Video generation failed: ${error.message}`);
      }
      throw new Error("An unknown error occurred during video generation.");
    }
  };