import { SEED_BOOKED, SESSIONS, type CourseId } from "./courses";

export interface Application {
  code: string;
  course: CourseId;
  sessionId: string;
  name: string;
  phone: string;
  email: string;
  note: string;
  createdAt: string;
}

export interface NewApplication {
  course: CourseId;
  sessionId: string;
  name: string;
  phone: string;
  email: string;
  note: string;
}

const DB_URL =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.NEON_DATABASE_URL ||
  "";

// ── in-memory 폴백 (DB 미설정 시 데모 동작) ──────────
type Store = { apps: Application[] };
const g = globalThis as unknown as { __codego?: Store };
if (!g.__codego) g.__codego = { apps: [] };
const memory = g.__codego;

function genCode(): string {
  const n = Math.floor(Math.random() * 9000) + 1000;
  const t = Date.now().toString(36).slice(-4).toUpperCase();
  return `CG-${t}${n}`;
}

// ── Neon (lazy) ──────────────────────────────────────
let sqlPromise: Promise<((strings: TemplateStringsArray, ...v: unknown[]) => Promise<unknown[]>) | null> | null = null;

async function getSql() {
  if (!DB_URL) return null;
  if (!sqlPromise) {
    sqlPromise = (async () => {
      try {
        const { neon } = await import("@neondatabase/serverless");
        const sql = neon(DB_URL);
        await sql`CREATE TABLE IF NOT EXISTS applications (
          code TEXT PRIMARY KEY,
          course TEXT NOT NULL,
          session_id TEXT NOT NULL,
          name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT NOT NULL,
          note TEXT DEFAULT '',
          created_at TIMESTAMPTZ DEFAULT now()
        )`;
        return sql as unknown as (s: TemplateStringsArray, ...v: unknown[]) => Promise<unknown[]>;
      } catch (e) {
        console.error("[codego] Neon init failed, using memory fallback:", e);
        return null;
      }
    })();
  }
  return sqlPromise;
}

// ── public API ───────────────────────────────────────
export async function getBookedCounts(): Promise<Record<string, number>> {
  const counts: Record<string, number> = { ...SEED_BOOKED };
  const sql = await getSql();
  if (sql) {
    try {
      const rows = (await sql`SELECT session_id, COUNT(*)::int AS c FROM applications GROUP BY session_id`) as {
        session_id: string;
        c: number;
      }[];
      for (const r of rows) counts[r.session_id] = (counts[r.session_id] || 0) + r.c;
    } catch (e) {
      console.error("[codego] getBookedCounts failed:", e);
    }
  } else {
    for (const a of memory.apps) counts[a.sessionId] = (counts[a.sessionId] || 0) + 1;
  }
  return counts;
}

export async function getRemaining(sessionId: string): Promise<number> {
  const def = SESSIONS.find((s) => s.id === sessionId);
  if (!def) return 0;
  const counts = await getBookedCounts();
  return Math.max(0, def.capacity - (counts[sessionId] || 0));
}

export async function createApplication(input: NewApplication): Promise<Application> {
  const app: Application = {
    code: genCode(),
    ...input,
    createdAt: new Date().toISOString(),
  };
  const sql = await getSql();
  if (sql) {
    await sql`INSERT INTO applications (code, course, session_id, name, phone, email, note)
      VALUES (${app.code}, ${app.course}, ${app.sessionId}, ${app.name}, ${app.phone}, ${app.email}, ${app.note})`;
  } else {
    memory.apps.push(app);
  }
  return app;
}

export async function getApplicationByCode(code: string): Promise<Application | null> {
  const sql = await getSql();
  if (sql) {
    const rows = (await sql`SELECT code, course, session_id, name, phone, email, note, created_at
      FROM applications WHERE code = ${code} LIMIT 1`) as Record<string, unknown>[];
    if (!rows.length) return null;
    const r = rows[0];
    return {
      code: r.code as string,
      course: r.course as CourseId,
      sessionId: r.session_id as string,
      name: r.name as string,
      phone: r.phone as string,
      email: r.email as string,
      note: (r.note as string) || "",
      createdAt: new Date(r.created_at as string).toISOString(),
    };
  }
  return memory.apps.find((a) => a.code === code) || null;
}

export const usingDatabase = !!DB_URL;
