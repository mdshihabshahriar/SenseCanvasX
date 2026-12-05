"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lessonRouter = void 0;
const express_1 = require("express");
const database_1 = require("../db/database");
const aiService_1 = require("../services/aiService");
exports.lessonRouter = (0, express_1.Router)();
exports.lessonRouter.get("/", (_req, res) => {
    const db = (0, database_1.readDatabase)();
    res.json({
        lessons: db.lessons,
        auditLog: db.auditLog,
    });
});
exports.lessonRouter.post("/", async (req, res) => {
    try {
        const body = req.body;
        if (!body.lesson || !body.lesson.id || !Array.isArray(body.lesson.blocks)) {
            res.status(400).json({ error: "Invalid lesson payload" });
            return;
        }
        const db = (0, database_1.readDatabase)();
        let aiMetaInfo = "deterministic-sentence-chunker";
        const enrichedBlocks = await Promise.all(body.lesson.blocks.map(async (blk) => {
            if (blk.type !== "paragraph")
                return blk;
            const { adapted, meta } = await (0, aiService_1.adaptBlockWithAI)({
                standardEn: blk.representations.standard.en,
                standardBn: blk.representations.standard.bn,
                runtimeApiKey: body.runtimeApiKey,
            });
            aiMetaInfo = `${meta.provider}:${meta.model}`;
            return {
                ...blk,
                representations: {
                    ...blk.representations,
                    simplified: { en: adapted.simplifiedEn, bn: adapted.simplifiedBn },
                    literal: { en: adapted.literalEn, bn: adapted.literalBn },
                    chunksEn: adapted.chunksEn,
                    chunksBn: adapted.chunksBn,
                    captions: { en: adapted.captionsEn, bn: adapted.captionsBn },
                },
            };
        }));
        const savedLesson = {
            ...body.lesson,
            blocks: enrichedBlocks,
        };
        db.lessons.unshift(savedLesson);
        (0, database_1.appendAudit)(db, {
            actor: body.actor ?? "Teacher (Studio API)",
            action: "Created & Adapted Lesson",
            lessonId: savedLesson.id,
            detail: `Published "${savedLesson.title}" and generated 5-profile adaptations via ${aiMetaInfo}.`,
        });
        (0, database_1.writeDatabase)(db);
        res.json({
            lesson: savedLesson,
            auditLog: db.auditLog,
            aiUsed: aiMetaInfo,
        });
    }
    catch (err) {
        res.status(500).json({
            error: err instanceof Error ? err.message : "Failed to save lesson",
        });
    }
});
exports.lessonRouter.post("/confirm-chart", (req, res) => {
    try {
        const body = req.body;
        const db = (0, database_1.readDatabase)();
        const lesson = db.lessons.find((l) => l.id === body.lessonId);
        if (!lesson) {
            res.status(404).json({ error: "Lesson not found" });
            return;
        }
        lesson.blocks = lesson.blocks.map((b) => b.id !== body.blockId
            ? b
            : {
                ...b,
                reviewStatus: body.chart.verifiedByTeacher ? "approved" : b.reviewStatus,
                confidenceScore: body.chart.overallConfidence,
                representations: {
                    ...b.representations,
                    graphData: body.chart,
                },
            });
        (0, database_1.appendAudit)(db, {
            actor: "Learner / Teacher Confirmation",
            action: "Confirmed Chart Values",
            lessonId: body.lessonId,
            blockId: body.blockId,
            detail: `Confirmed structured values for "${body.chart.title}".`,
        });
        (0, database_1.writeDatabase)(db);
        res.json({ lessons: db.lessons, auditLog: db.auditLog });
    }
    catch (err) {
        res.status(500).json({
            error: err instanceof Error ? err.message : "Failed to confirm chart values",
        });
    }
});
