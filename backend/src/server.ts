import "dotenv/config";
import express from "express";
import cors from "cors";
import { healthRouter } from "./routes/healthRoutes";
import { lessonRouter } from "./routes/lessonRoutes";
import { profileRouter } from "./routes/profileRoutes";
import { teacherRouter } from "./routes/teacherRoutes";
import { aiRouter } from "./routes/aiRoutes";
import { initDatabase } from "./db/database";

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
const FRONTEND_ORIGINS = (process.env.FRONTEND_ORIGIN ?? "http://localhost:3000")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: [...FRONTEND_ORIGINS, "http://127.0.0.1:3000", "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "x-sensecanvas-ai-key"],
  })
);
app.use(express.json({ limit: "15mb" }));

app.use("/api/health", healthRouter);
app.use("/api/lessons", lessonRouter);
app.use("/api/profile", profileRouter);
app.use("/api/teacher", teacherRouter);
app.use("/api/ai", aiRouter);

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`SenseCanvas X Backend running at http://localhost:${PORT}`);
  });
});
