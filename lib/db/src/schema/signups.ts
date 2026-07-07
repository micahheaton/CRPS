import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const signupsTable = pgTable("signups", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  interest: text("interest").notNull(),
  role: text("role"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertSignupSchema = createInsertSchema(signupsTable).omit({
  id: true,
  createdAt: true,
});
export type InsertSignup = z.infer<typeof insertSignupSchema>;
export type Signup = typeof signupsTable.$inferSelect;
