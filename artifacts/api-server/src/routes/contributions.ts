import { Router, type IRouter } from "express";
import { db, contributionsTable } from "@workspace/db";
import { CreateContributionBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contributions", async (req, res): Promise<void> => {
  const parsed = CreateContributionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Please include a message." });
    return;
  }

  const message = parsed.data.message.trim();
  if (message.length === 0) {
    res.status(400).json({ message: "Please include a message." });
    return;
  }

  await db.insert(contributionsTable).values({
    kind: parsed.data.kind,
    name: parsed.data.name?.trim() || null,
    email: parsed.data.email?.trim() || null,
    message,
  });

  res.status(201).json({
    message: "Received. A person reads every submission before anything is published.",
  });
});

export default router;
