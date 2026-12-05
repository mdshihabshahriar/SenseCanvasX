"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const healthRoutes_1 = require("./routes/healthRoutes");
const lessonRoutes_1 = require("./routes/lessonRoutes");
const profileRoutes_1 = require("./routes/profileRoutes");
const teacherRoutes_1 = require("./routes/teacherRoutes");
const aiRoutes_1 = require("./routes/aiRoutes");
const database_1 = require("./db/database");
const app = (0, express_1.default)();
const PORT = Number(process.env.PORT ?? 4000);
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN ?? "http://localhost:3000";
app.use((0, cors_1.default)({
    origin: [FRONTEND_ORIGIN, "http://127.0.0.1:3000"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "x-sensecanvas-ai-key"],
}));
app.use(express_1.default.json({ limit: "15mb" }));
app.use("/api/health", healthRoutes_1.healthRouter);
app.use("/api/lessons", lessonRoutes_1.lessonRouter);
app.use("/api/profile", profileRoutes_1.profileRouter);
app.use("/api/teacher", teacherRoutes_1.teacherRouter);
app.use("/api/ai", aiRoutes_1.aiRouter);
(0, database_1.initDatabase)().then(() => {
    app.listen(PORT, () => {
        console.log(`SenseCanvas X Backend running at http://localhost:${PORT}`);
    });
});
