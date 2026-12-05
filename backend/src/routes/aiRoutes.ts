import { Router } from "express";
import { appendAudit, readDatabase, writeDatabase } from "../db/database";
import { askTutorWithAI, extractChartWithAI } from "../services/aiService";
import { ChartData, Language, LearnerProfile } from "../types/sensecanvas";

export const aiRouter = Router();

aiRouter.post("/extract-chart", async (req, res) => {
  try {
    const body = req.body as {
      fileName?: string;
      imageBase64?: string;
      mimeType?: string;
      runtimeApiKey?: string;
    };

    if (!body.fileName) {
      res.status(400).json({ error: "fileName is required" });
      return;
    }

    const { lesson, meta } = await extractChartWithAI({
      fileName: body.fileName,
      imageBase64: body.imageBase64,
      mimeType: body.mimeType,
      runtimeApiKey: body.runtimeApiKey,
    });

    const db = readDatabase();
    db.lessons.unshift(lesson);
    db.aiCache[lesson.id] = {
      timestamp: new Date().toISOString(),
      provider: `${meta.provider}:${meta.model}`,
      output: meta,
    };
    appendAudit(db, {
      actor: `AI Pipeline (${meta.provider}:${meta.model})`,
      action: "Extracted Textbook Page",
      lessonId: lesson.id,
      detail: `${meta.promptSummary} • Zod validated: ${meta.validatedWithZod}`,
    });
    writeDatabase(db);

    res.json({
      lesson,
      auditLog: db.auditLog,
      aiMeta: meta,
    });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : "AI extraction failed",
    });
  }
});

aiRouter.post("/tutor", async (req, res) => {
  try {
    const body = req.body as {
      query: string;
      lessonId: string;
      chart?: ChartData;
      profile: LearnerProfile;
      language: Language;
      runtimeApiKey?: string;
    };

    const db = readDatabase();
    const lesson = db.lessons.find((l) => l.id === body.lessonId) ?? db.lessons[0];

    const output = await askTutorWithAI({
      query: body.query,
      lesson,
      chart: body.chart,
      profile: body.profile,
      language: body.language,
      runtimeApiKey: body.runtimeApiKey,
    });

    res.json(output);
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : "AI tutor request failed",
    });
  }
});
