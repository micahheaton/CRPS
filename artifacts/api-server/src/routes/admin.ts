import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { desc, eq } from "drizzle-orm";
import { db, whispersTable, contributionsTable } from "@workspace/db";
import {
  GetModerationQueueResponse,
  ModerateWhisperBody,
  ModerateWhisperResponse,
  ModerateContributionBody,
  ModerateContributionResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    res.status(401).json({
      message:
        "Admin access is not configured yet. Set the ADMIN_PASSWORD secret to enable moderation.",
    });
    return;
  }
  const provided = req.get("x-admin-password");
  if (provided !== adminPassword) {
    res.status(401).json({ message: "Wrong password." });
    return;
  }
  next();
}

router.get("/admin/queue", requireAdmin, async (_req, res): Promise<void> => {
  const whispers = await db
    .select()
    .from(whispersTable)
    .where(eq(whispersTable.status, "pending"))
    .orderBy(desc(whispersTable.createdAt));

  const contributions = await db
    .select()
    .from(contributionsTable)
    .where(eq(contributionsTable.status, "pending"))
    .orderBy(desc(contributionsTable.createdAt));

  res.json(
    GetModerationQueueResponse.parse({
      whispers: whispers.map((w) => ({
        ...w,
        createdAt: w.createdAt.toISOString(),
      })),
      contributions: contributions.map((c) => ({
        ...c,
        createdAt: c.createdAt.toISOString(),
      })),
    }),
  );
});

router.patch(
  "/admin/whispers/:id",
  requireAdmin,
  async (req, res): Promise<void> => {
    const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const id = parseInt(raw, 10);
    if (Number.isNaN(id)) {
      res.status(404).json({ message: "Whisper not found." });
      return;
    }

    const parsed = ModerateWhisperBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: "Decision must be approve or dismiss." });
      return;
    }

    const status = parsed.data.decision === "approve" ? "approved" : "dismissed";
    const [whisper] = await db
      .update(whispersTable)
      .set({ status })
      .where(eq(whispersTable.id, id))
      .returning();

    if (!whisper) {
      res.status(404).json({ message: "Whisper not found." });
      return;
    }

    res.json(
      ModerateWhisperResponse.parse({
        ...whisper,
        createdAt: whisper.createdAt.toISOString(),
      }),
    );
  },
);

router.patch(
  "/admin/contributions/:id",
  requireAdmin,
  async (req, res): Promise<void> => {
    const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const id = parseInt(raw, 10);
    if (Number.isNaN(id)) {
      res.status(404).json({ message: "Contribution not found." });
      return;
    }

    const parsed = ModerateContributionBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: "Decision must be reviewed or dismiss." });
      return;
    }

    const status =
      parsed.data.decision === "reviewed" ? "reviewed" : "dismissed";
    const [contribution] = await db
      .update(contributionsTable)
      .set({ status })
      .where(eq(contributionsTable.id, id))
      .returning();

    if (!contribution) {
      res.status(404).json({ message: "Contribution not found." });
      return;
    }

    res.json(
      ModerateContributionResponse.parse({
        ...contribution,
        createdAt: contribution.createdAt.toISOString(),
      }),
    );
  },
);

export default router;
