import OpenAI from "openai";
import { getOpenAIClient } from "../utils/openaiUtil";



export const generatePptOutlineDirections = async (topic: string, language?: string): Promise<string[] | undefined> => {

    if (!topic?.trim()) {
        return undefined;
    }

    const systemPrompt = `You are a professional PPT assistant. Your task is to provide 3-5 different outline directions for creating a PowerPoint presentation about the given topic. Each direction should represent a distinct approach or perspective on the topic. Respond only with a JSON array of strings, where each string is a concise description of one outline direction. Respond in ${language === 'zh' ? 'Chinese' : 'English'}`;
    try {
        const openai = getOpenAIClient();

        if (!openai) {
            return undefined;
        }

        const response = await openai.chat.completions.create({
            model: process.env.OPENAI_MODEL!,
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: `Topic: ${topic}` }
            ],
            response_format: { type: "json_object" },
            temperature: 0.7,
            max_tokens: 2000
        });

        const content = response.choices[0].message.content;
        if (!content) {
            return undefined;
        }

        // Parse the JSON response
        const result = JSON.parse(content);

        // Ensure we have an array of strings
        if (Array.isArray(result) && result.length >= 3 && result.length <= 5) {
            return result as string[];
        } else {
            return undefined;
        }
    } catch (error) {
        console.error('Error generating PPT outline directions:', error);
        return undefined;
    }
};

export const generatePptJsonFromOutline = async (outline: string, language?: string): Promise<any | undefined> => {
    if (!outline?.trim()) {
        return undefined;
    }

    const systemPrompt = `You are a professional PPT generator specialized in creating presentations compatible with the PPTXgenJS library.
Please create a complete PowerPoint presentation JSON structure based on the provided outline.
The JSON must follow this exact format:
{
  "title": "Presentation Title",
  "slides": [
    {
      "title": "Slide Title",
      "items": ["Bullet point 1", "Bullet point 2", ...]
    },
    ...
  ]
}
Each slide must contain a title and an array of bullet point items (strings).
The first slide should be a title slide with the main title, and may optionally include a subtitle in the items array.
Content should be concise and professional, with all non-technical text in ${language === 'zh' ? 'Chinese' : 'English'}.
Return only the JSON object without any additional text or markdown.`;

    try {
        const openai = getOpenAIClient();

        if (!openai) {
            return undefined;
        }

        const response = await openai.chat.completions.create({
            model: process.env.OPENAI_MODEL!,
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: `Outline: ${outline}` }
            ],
            response_format: { type: "json_object" },
            temperature: 0.7,
            max_tokens: 3000
        });

        const content = response.choices[0].message.content;
        if (!content) {
            return undefined;
        }

        // Parse the JSON response
        const result = JSON.parse(content);

        // Validate the structure has required fields
        if (result.title && Array.isArray(result.slides)) {
            return result;
        } else {
            return undefined;
        }
    } catch (error) {
        console.error('Error generating PPT JSON from outline:', error);
        return undefined;
    }
};
