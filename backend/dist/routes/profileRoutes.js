"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.profileRouter = void 0;
const express_1 = require("express");
const database_1 = require("../db/database");
exports.profileRouter = (0, express_1.Router)();
exports.profileRouter.get("/", (req, res) => {
    const id = req.query.id ?? "learner-demo-1";
    const db = (0, database_1.readDatabase)();
    res.json({ profile: db.profiles[id] ?? null });
});
exports.profileRouter.post("/", (req, res) => {
    try {
        const body = req.body;
        if (!body.profile || !body.profile.id) {
            res.status(400).json({ error: "Invalid profile payload" });
            return;
        }
        const db = (0, database_1.readDatabase)();
        db.profiles[body.profile.id] = body.profile;
        (0, database_1.writeDatabase)(db);
        res.json({ profile: body.profile });
    }
    catch (err) {
        res.status(500).json({
            error: err instanceof Error ? err.message : "Failed to save profile",
        });
    }
});
