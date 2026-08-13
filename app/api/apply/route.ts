import { NextResponse } from "next/server";
import { SESSIONS, type CourseId } from "@/lib/courses";
import { createApplication, getRemaining } from "@/lib/data";

export const dynamic = "force-dynamic";

const PHONE_RE = /^01[016789][0-9]{7,8}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const sessionId = String(body.sessionId || "");
  const name = String(body.name || "").trim();
  const phoneRaw = String(body.phone || "").replace(/[^0-9]/g, "");
  const email = String(body.email || "").trim();
  const note = String(body.note || "").trim().slice(0, 1000);

  const session = SESSIONS.find((s) => s.id === sessionId);
  if (!session) return NextResponse.json({ error: "회차를 선택해 주세요." }, { status: 400 });
  if (name.length < 2) return NextResponse.json({ error: "이름을 정확히 입력해 주세요." }, { status: 400 });
  if (!PHONE_RE.test(phoneRaw)) return NextResponse.json({ error: "연락처(휴대폰 번호)를 정확히 입력해 주세요." }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "이메일을 정확히 입력해 주세요." }, { status: 400 });

  const remaining = await getRemaining(sessionId);
  if (remaining <= 0) return NextResponse.json({ error: "선택한 회차가 마감되었습니다. 다른 날짜를 선택해 주세요." }, { status: 409 });

  const app = await createApplication({
    course: session.course as CourseId,
    sessionId,
    name,
    phone: phoneRaw,
    email,
    note,
  });

  return NextResponse.json({ ok: true, code: app.code, sessionLabel: session.label });
}
