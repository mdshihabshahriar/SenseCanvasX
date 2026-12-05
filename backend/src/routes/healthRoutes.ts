import { Router } from "express";
import { readDatabase } from "../db/database";
import { getActiveAIStatus } from "../services/aiService";

export const healthRouter = Router();

healthRouter.get("/", (req, res) => {
  const db = readDatabase();
  const runtimeKey = req.header("x-sensecanvas-ai-key") ?? undefined;
  const ai = getActiveAIStatus(runtimeKey);
  const pendingReviews = db.lessons.reduce(
    (sum, l) => sum + l.blocks.filter((b) => b.reviewStatus !== "approved").length,
    0
  );

  res.json({
    backend: "online",
    storage: process.env.DATABASE_URL ? "Neon PostgreSQL (connected)" : "backend/data/sensecanvas-db.json",
    aiProvider: ai.provider,
    aiModel: ai.model,
    counts: {
      lessons: db.lessons.length,
      pendingReviews,
      auditEntries: db.auditLog.length,
    },
  });
});
