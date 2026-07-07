import { Router, type IRouter } from "express";
import { db, signupsTable } from "@workspace/db";
import { CreateSignupBody, CreateSignupResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/signups", async (req, res): Promise<void> => {
  const parsed = CreateSignupBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Please enter a valid email address." });
    return;
  }

  const [signup] = await db
    .insert(signupsTable)
    .values({
      email: parsed.data.email,
      interest: parsed.data.interest,
      role: parsed.data.role ?? null,
    })
    .returning();

  res.status(201).json(
    CreateSignupResponse.parse({
      ...signup,
      createdAt: signup.createdAt.toISOString(),
    }),
  );
});

export default router;
