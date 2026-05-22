import { GoogleGenerativeAI } from '@google/generative-ai';
import { getGeminiKey } from '@/lib/storage';

// const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);
function getModel() {
  const key = getGeminiKey();

  if (!key) {
    throw new Error('Missing Gemini API Key');
  }

  const genAI = new GoogleGenerativeAI(key);

  return genAI.getGenerativeModel({
    model: 'gemini-2.5-flash-lite',
  });
}

export async function generateText(prompt, text) {
  const model = getModel();

  const finalPrompt = `
You are an AI writing assistant inside Microsoft Word.

User Instruction:
${prompt}

Selected Text:
${text}

Return ONLY the improved text.
`;

  const result = await model.generateContent(finalPrompt);

  return result.response.text();
}
