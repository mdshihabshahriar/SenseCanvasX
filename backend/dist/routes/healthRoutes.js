"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.healthRouter = void 0;
const express_1 = require("express");
const database_1 = require("../db/database");
const aiService_1 = require("../services/aiService");
exports.healthRouter = (0, express_1.Router)();
exports.healthRouter.get("/", (req, res) => {
    const db = (0, database_1.readDatabase)();
    const runtimeKey = req.header("x-sensecanvas-ai-key") ?? undefined;
    const ai = (0, aiService_1.getActiveAIStatus)(runtimeKey);
    const pendingReviews = db.lessons.reduce((sum, l) => sum + l.blocks.filter((b) => b.reviewStatus !== "approved").length, 0);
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
