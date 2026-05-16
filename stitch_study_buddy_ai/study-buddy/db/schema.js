import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";

export const decks = pgTable("decks", {
  id: serial().primaryKey(),
  title: text().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const flashcards = pgTable("flashcards", {
  id: serial().primaryKey(),
  deckId: integer("deck_id").notNull().references(() => decks.id),
  front: text().notNull(),
  back: text().notNull(),
});
