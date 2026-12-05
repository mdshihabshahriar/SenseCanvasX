"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiRouter = void 0;
const express_1 = require("express");
const database_1 = require("../db/database");
const aiService_1 = require("../services/aiService");
exports.aiRouter = (0, express_1.Router)();
exports.aiRouter.post("/extract-chart", async (req, res) => {
    try {
        const body = req.body;
        if (!body.fileName) {
            res.status(400).json({ error: "fileName is required" });
            return;
        }
        const { lesson, meta } = await (0, aiService_1.extractChartWithAI)({
            fileName: body.fileName,
            imageBase64: body.imageBase64,
            mimeType: body.mimeType,
            runtimeApiKey: body.runtimeApiKey,
        });
        const db = (0, database_1.readDatabase)();
        db.lessons.unshift(lesson);
        db.aiCache[lesson.id] = {
            timestamp: new Date().toISOString(),
            provider: `${meta.provider}:${meta.model}`,
            output: meta,
        };
        (0, database_1.appendAudit)(db, {
            actor: `AI Pipeline (${meta.provider}:${meta.model})`,
            action: "Extracted Textbook Page",
            lessonId: lesson.id,
            detail: `${meta.promptSummary} • Zod validated: ${meta.validatedWithZod}`,
        });
        (0, database_1.writeDatabase)(db);
        res.json({
            lesson,
            auditLog: db.auditLog,
            aiMeta: meta,
        });
    }
    catch (err) {
        res.status(500).json({
            error: err instanceof Error ? err.message : "AI extraction failed",
        });
    }
});
exports.aiRouter.post("/tutor", async (req, res) => {
    try {
        const body = req.body;
        const db = (0, database_1.readDatabase)();
        const lesson = db.lessons.find((l) => l.id === body.lessonId) ?? db.lessons[0];
        const output = await (0, aiService_1.askTutorWithAI)({
            query: body.query,
            lesson,
            chart: body.chart,
            profile: body.profile,
            language: body.language,
            runtimeApiKey: body.runtimeApiKey,
        });
        res.json(output);
    }
    catch (err) {
        res.status(500).json({
            error: err instanceof Error ? err.message : "AI tutor request failed",
        });
    }
});
