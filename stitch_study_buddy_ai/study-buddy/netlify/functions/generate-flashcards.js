import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const { text } = await req.json();

  if (!text || text.trim() === "") {
    return Response.json({ error: "Text is required" }, { status: 400 });
  }

  const prompt = `You are an expert tutor. Create a 10-card study deck based on the following lecture text.
Return the output as a JSON array of objects, where each object has a "front" (the question or concept) and a "back" (the answer or explanation).
Ensure the output is pure JSON and nothing else (no markdown wrapping).

Lecture text:
${text}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  let rawText = response.text;
  rawText = rawText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

  const flashcards = JSON.parse(rawText);

  if (!Array.isArray(flashcards) || flashcards.length === 0) {
    return Response.json(
      { error: "Failed to generate flashcards from AI response" },
      { status: 500 }
    );
  }

  return Response.json(flashcards);
};

export const config = {
  path: "/api/generate-flashcards",
};
