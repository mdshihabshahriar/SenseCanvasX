import { Router } from "express";
import { appendAudit, readDatabase, writeDatabase } from "../db/database";

export const teacherRouter = Router();

teacherRouter.post("/approve", (req, res) => {
  try {
    const body = req.body as {
      lessonId: string;
      blockId: string;
      updatedBn?: string;
      updatedSimplifiedEn?: string;
      reviewer?: string;
    };

    const db = readDatabase();
    const lesson = db.lessons.find((l) => l.id === body.lessonId);
    if (!lesson) {
      res.status(404).json({ error: "Lesson not found" });
      return;
    }

    lesson.blocks = lesson.blocks.map((b) =>
      b.id !== body.blockId
        ? b
        : {
            ...b,
            reviewStatus: "approved",
            confidenceScore: 1,
            reviewedBy: body.reviewer ?? "Teacher / Specialist",
            representations: {
              ...b.representations,
              standard: {
                ...b.representations.standard,
                bn: body.updatedBn ?? b.representations.standard.bn,
              },
              simplified: {
                ...b.representations.simplified,
                en: body.updatedSimplifiedEn ?? b.representations.simplified.en,
              },
              graphData: b.representations.graphData
                ? {
                    ...b.representations.graphData,
                    verifiedByTeacher: true,
                    overallConfidence: 1,
                  }
                : undefined,
            },
          }
    );

    appendAudit(db, {
      actor: body.reviewer ?? "Teacher (Studio)",
      action: "Approved & Cached",
      lessonId: body.lessonId,
      blockId: body.blockId,
      detail: "Reviewed AI adaptation and cached verified block in backend database.",
    });
    writeDatabase(db);

    res.json({ lessons: db.lessons, auditLog: db.auditLog });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : "Approval failed",
    });
  }
});
