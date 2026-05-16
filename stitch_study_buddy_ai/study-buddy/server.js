import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY });

app.post('/api/generate-flashcards', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ error: 'Text is required' });
    }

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

    // Clean up potential markdown formatting if the model still includes it
    rawText = rawText.replace(/```json\n/g, '').replace(/```\n/g, '').replace(/```/g, '').trim();

    const flashcards = JSON.parse(rawText);

    if (!Array.isArray(flashcards) || flashcards.length === 0) {
      return res.status(500).json({ error: 'Failed to generate flashcards from AI response' });
    }

    res.json(flashcards);
  } catch (error) {
    console.error('Error generating flashcards:', error);
    res.status(500).json({ error: 'Internal server error while generating flashcards' });
  }
});

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
