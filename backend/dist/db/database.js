"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initDatabase = initDatabase;
exports.readDatabase = readDatabase;
exports.writeDatabase = writeDatabase;
exports.appendAudit = appendAudit;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const pg_1 = require("pg");
const seedLessons_1 = require("../data/seedLessons");
const DATA_DIR = path_1.default.join(process.cwd(), "data");
const DB_PATH = path_1.default.join(DATA_DIR, "sensecanvas-db.json");
let pgPool = null;
let memoryCache = null;
function createSeedDatabase() {
    return {
        lessons: seedLessons_1.INITIAL_LESSONS,
        auditLog: seedLessons_1.INITIAL_AUDIT_LOG,
        profiles: {},
        aiCache: {},
    };
}
function readLocalFile() {
    try {
        if (!fs_1.default.existsSync(DB_PATH)) {
            const seed = createSeedDatabase();
            writeLocalFile(seed);
            return seed;
        }
        const raw = fs_1.default.readFileSync(DB_PATH, "utf-8");
        const parsed = JSON.parse(raw);
        if (!parsed.lessons || !Array.isArray(parsed.lessons)) {
            return createSeedDatabase();
        }
        return parsed;
    }
    catch {
        return createSeedDatabase();
    }
}
function writeLocalFile(db) {
    try {
        if (!fs_1.default.existsSync(DATA_DIR)) {
            fs_1.default.mkdirSync(DATA_DIR, { recursive: true });
        }
        fs_1.default.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
    }
    catch (err) {
        console.error("Failed to write local DB:", err);
    }
}
async function initDatabase() {
    const dbUrl = process.env.DATABASE_URL?.trim();
    if (!dbUrl) {
        memoryCache = readLocalFile();
        console.log("Storage: Local JSON file (backend/data/sensecanvas-db.json)");
        return;
    }
    try {
        pgPool = new pg_1.Pool({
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
        const res = await pgPool.query("SELECT payload FROM sensecanvas_store WHERE id = 'main' LIMIT 1");
        if (res.rows.length > 0 && res.rows[0].payload?.lessons) {
            memoryCache = res.rows[0].payload;
            console.log("Storage: Neon PostgreSQL connected & loaded");
        }
        else {
            const seed = createSeedDatabase();
            memoryCache = seed;
            await pgPool.query(`INSERT INTO sensecanvas_store (id, payload) VALUES ('main', $1::jsonb)
         ON CONFLICT (id) DO UPDATE SET payload = $1::jsonb, updated_at = NOW()`, [JSON.stringify(seed)]);
            console.log("Storage: Neon PostgreSQL connected & seeded");
        }
    }
    catch (err) {
        console.error("Neon PostgreSQL connection failed, falling back to local JSON:", err);
        pgPool = null;
        memoryCache = readLocalFile();
    }
}
function readDatabase() {
    if (memoryCache)
        return memoryCache;
    memoryCache = readLocalFile();
    return memoryCache;
}
function writeDatabase(db) {
    memoryCache = db;
    if (pgPool) {
        pgPool
            .query(`INSERT INTO sensecanvas_store (id, payload, updated_at) VALUES ('main', $1::jsonb, NOW())
         ON CONFLICT (id) DO UPDATE SET payload = $1::jsonb, updated_at = NOW()`, [JSON.stringify(db)])
            .catch((err) => console.error("Failed to sync to Neon PostgreSQL:", err));
    }
    else {
        writeLocalFile(db);
    }
}
function appendAudit(db, entry) {
    db.auditLog.unshift({
        id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        ...entry,
    });
    db.auditLog = db.auditLog.slice(0, 50);
}
