import { db } from "../../db/index.js";
import { flashcards } from "../../db/schema.js";
import { eq } from "drizzle-orm";

export default async (req) => {
  const url = new URL(req.url);

  if (req.method === "GET") {
    const deckId = url.searchParams.get("deck_id");
    if (!deckId) {
      return Response.json({ error: "deck_id is required" }, { status: 400 });
    }
    const cards = await db
      .select()
      .from(flashcards)
      .where(eq(flashcards.deckId, parseInt(deckId, 10)));
    return Response.json(cards);
  }

  if (req.method === "POST") {
    const { cards } = await req.json();
    const inserted = await db.insert(flashcards).values(cards).returning();
    return Response.json(inserted, { status: 201 });
  }

  return new Response("Method Not Allowed", { status: 405 });
};

export const config = {
  path: "/api/flashcards",
};
