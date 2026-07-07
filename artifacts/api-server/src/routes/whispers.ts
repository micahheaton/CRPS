import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { db, whispersTable } from "@workspace/db";
import { ListWhispersResponse, SubmitWhisperBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/whispers", async (_req, res): Promise<void> => {
  const whispers = await db
    .select()
    .from(whispersTable)
    .where(eq(whispersTable.status, "approved"))
    .orderBy(desc(whispersTable.createdAt));

  res.json(
    ListWhispersResponse.parse(
      whispers.map((w) => ({ ...w, createdAt: w.createdAt.toISOString() })),
    ),
  );
});

router.post("/whispers", async (req, res): Promise<void> => {
  const parsed = SubmitWhisperBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      message: "A whisper needs a message, 280 characters or fewer.",
    });
    return;
  }

  const message = parsed.data.message.trim();
  if (message.length === 0) {
    res.status(400).json({
      message: "A whisper needs a message, 280 characters or fewer.",
    });
    return;
  }

  await db.insert(whispersTable).values({
    message,
    firstName: parsed.data.firstName?.trim() || null,
  });

  res.status(201).json({
    message: "Received. Every whisper is read by a person before it appears.",
  });
});

export default router;
