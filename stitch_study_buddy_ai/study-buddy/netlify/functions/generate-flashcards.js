import { GoogleGenAI } from '@google/genai';

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { text } = await req.json();

    if (!text || text.trim() === '') {
      return new Response(JSON.stringify({ error: 'Text is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `
      You are an expert tutor. Create a 10-card study deck based on the following lecture text.
      Return the output as a JSON array of objects, where each object has a "front" (the question or concept) and a "back" (the answer or explanation).
      Ensure the output is pure JSON and nothing else (no markdown wrapping).

      Lecture text:
      ${text}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    let rawText = response.text;
    rawText = rawText.replace(/```json\n/g, '').replace(/```\n/g, '').replace(/```/g, '').trim();

    const flashcards = JSON.parse(rawText);

    if (!Array.isArray(flashcards) || flashcards.length === 0) {
      return new Response(JSON.stringify({ error: 'Failed to generate flashcards from AI response' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify(flashcards), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error generating flashcards:', error);
    return new Response(JSON.stringify({ error: 'Internal server error while generating flashcards' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
