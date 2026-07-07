import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const whispersTable = pgTable("whispers", {
  id: serial("id").primaryKey(),
  message: text("message").notNull(),
  firstName: text("first_name"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertWhisperSchema = createInsertSchema(whispersTable).omit({
  id: true,
  status: true,
  createdAt: true,
});
export type InsertWhisper = z.infer<typeof insertWhisperSchema>;
export type Whisper = typeof whispersTable.$inferSelect;
