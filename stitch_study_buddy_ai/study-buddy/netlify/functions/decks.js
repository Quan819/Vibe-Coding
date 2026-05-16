import { db } from "../../db/index.js";
import { decks } from "../../db/schema.js";
import { desc, eq } from "drizzle-orm";

export default async (req) => {
  if (req.method === "GET") {
    const allDecks = await db.select().from(decks).orderBy(desc(decks.createdAt));
    return Response.json(allDecks);
  }

  if (req.method === "POST") {
    const { title } = await req.json();
    const [deck] = await db.insert(decks).values({ title }).returning();
    return Response.json(deck, { status: 201 });
  }

  return new Response("Method Not Allowed", { status: 405 });
};

export const config = {
  path: "/api/decks",
};
