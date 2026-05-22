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

export async function generateText({ prompt, selectedText, documentText, messages }) {
  const model = getModel();

  const conversation = messages
    .map((msg) => `${msg.role.toUpperCase()}: ${msg.content}`)
    .join('\n');

  const finalPrompt = `
You are Conqr AI, an intelligent AI assistant inside Microsoft Word.

You help users:
- write
- edit
- summarize
- brainstorm
- improve documents
- answer questions about documents

DOCUMENT CONTENT:
${documentText}

CURRENT SELECTION:
${selectedText || 'No selection'}

CHAT HISTORY:
${conversation}

USER REQUEST:
${prompt}

Respond naturally and conversationally.
`;

  const result = await model.generateContent(finalPrompt);

  return result.response.text();
}
