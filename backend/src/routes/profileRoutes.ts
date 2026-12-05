import { Router } from "express";
import { readDatabase, writeDatabase } from "../db/database";
import { LearnerProfile } from "../types/sensecanvas";

export const profileRouter = Router();

profileRouter.get("/", (req, res) => {
  const id = (req.query.id as string) ?? "learner-demo-1";
  const db = readDatabase();
  res.json({ profile: db.profiles[id] ?? null });
});

profileRouter.post("/", (req, res) => {
  try {
    const body = req.body as { profile?: LearnerProfile };
    if (!body.profile || !body.profile.id) {
      res.status(400).json({ error: "Invalid profile payload" });
      return;
    }
    const db = readDatabase();
    db.profiles[body.profile.id] = body.profile;
    writeDatabase(db);
    res.json({ profile: body.profile });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : "Failed to save profile",
    });
  }
});
