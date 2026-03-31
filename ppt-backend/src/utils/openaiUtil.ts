import OpenAI from "openai";

// 延迟初始化 OpenAI 客户端
let openaiClient: OpenAI | null = null;

export const getOpenAIClient = (): OpenAI | undefined => {
  if (!openaiClient) {
    if (!process.env.OPENAI_API_BASE || !process.env.OPENAI_API_KEY || !process.env.OPENAI_MODEL) {
      return undefined
    }
    openaiClient = new OpenAI({
      baseURL: process.env.OPENAI_API_BASE,
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openaiClient;
};
