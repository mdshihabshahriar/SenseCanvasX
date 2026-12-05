import fs from "fs";
import path from "path";
import { Pool } from "pg";
import { INITIAL_AUDIT_LOG, INITIAL_LESSONS } from "../data/seedLessons";
import { AuditEntry, LearnerProfile, Lesson } from "../types/sensecanvas";

export interface SenseCanvasDatabase {
  lessons: Lesson[];
  auditLog: AuditEntry[];
  profiles: Record<string, LearnerProfile>;
  aiCache: Record<string, { timestamp: string; provider: string; output: unknown }>;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "sensecanvas-db.json");

let pgPool: Pool | null = null;
let memoryCache: SenseCanvasDatabase | null = null;

function createSeedDatabase(): SenseCanvasDatabase {
  return {
    lessons: INITIAL_LESSONS,
    auditLog: INITIAL_AUDIT_LOG,
    profiles: {},
    aiCache: {},
  };
}

function readLocalFile(): SenseCanvasDatabase {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const seed = createSeedDatabase();
      writeLocalFile(seed);
      return seed;
    }
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as SenseCanvasDatabase;
    if (!parsed.lessons || !Array.isArray(parsed.lessons)) {
      return createSeedDatabase();
    }
    return parsed;
  } catch {
    return createSeedDatabase();
  }
}

function writeLocalFile(db: SenseCanvasDatabase): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to write local DB:", err);
  }
}

export async function initDatabase(): Promise<void> {
  const dbUrl = process.env.DATABASE_URL?.trim();
  if (!dbUrl) {
    memoryCache = readLocalFile();
    console.log("Storage: Local JSON file (backend/data/sensecanvas-db.json)");
    return;
  }

  try {
    pgPool = new Pool({
      connectionString: dbUrl,
      ssl: dbUrl.includes("neon.tech") || dbUrl.includes("sslmode=require")
        ? { rejectUnauthorized: false }
        : undefined,
    });

    await pgPool.query(`
      CREATE TABLE IF NOT EXISTS sensecanvas_store (
        id TEXT PRIMARY KEY,
        payload JSONB NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    const res = await pgPool.query<{ payload: SenseCanvasDatabase }>(
      "SELECT payload FROM sensecanvas_store WHERE id = 'main' LIMIT 1"
    );

    if (res.rows.length > 0 && res.rows[0].payload?.lessons) {
      memoryCache = res.rows[0].payload;
      console.log("Storage: Neon PostgreSQL connected & loaded");
    } else {
      const seed = createSeedDatabase();
      memoryCache = seed;
      await pgPool.query(
        `INSERT INTO sensecanvas_store (id, payload) VALUES ('main', $1::jsonb)
         ON CONFLICT (id) DO UPDATE SET payload = $1::jsonb, updated_at = NOW()`,
        [JSON.stringify(seed)]
      );
      console.log("Storage: Neon PostgreSQL connected & seeded");
    }
  } catch (err) {
    console.error("Neon PostgreSQL connection failed, falling back to local JSON:", err);
    pgPool = null;
    memoryCache = readLocalFile();
  }
}

export function readDatabase(): SenseCanvasDatabase {
  if (memoryCache) return memoryCache;
  memoryCache = readLocalFile();
  return memoryCache;
}

export function writeDatabase(db: SenseCanvasDatabase): void {
  memoryCache = db;
  if (pgPool) {
    pgPool
      .query(
        `INSERT INTO sensecanvas_store (id, payload, updated_at) VALUES ('main', $1::jsonb, NOW())
         ON CONFLICT (id) DO UPDATE SET payload = $1::jsonb, updated_at = NOW()`,
        [JSON.stringify(db)]
      )
      .catch((err) => console.error("Failed to sync to Neon PostgreSQL:", err));
  } else {
    writeLocalFile(db);
  }
}

export function appendAudit(
  db: SenseCanvasDatabase,
  entry: Omit<AuditEntry, "id" | "timestamp">
): void {
  db.auditLog.unshift({
    id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    ...entry,
  });
  db.auditLog = db.auditLog.slice(0, 50);
}
