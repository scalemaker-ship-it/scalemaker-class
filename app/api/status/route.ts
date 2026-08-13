import { NextResponse } from "next/server";
import { SESSIONS, COURSES } from "@/lib/courses";
import { getApplicationByCode } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = (searchParams.get("code") || "").trim().toUpperCase();
  if (!code) return NextResponse.json({ error: "접수번호를 입력해 주세요." }, { status: 400 });

  const app = await getApplicationByCode(code);
  if (!app) return NextResponse.json({ error: "해당 접수번호를 찾을 수 없습니다." }, { status: 404 });

  const session = SESSIONS.find((s) => s.id === app.sessionId);
  const course = COURSES[app.course];
  return NextResponse.json({
    code: app.code,
    courseName: course?.name ?? app.course,
    sessionLabel: session?.label ?? app.sessionId,
    name: app.name,
    createdAt: app.createdAt,
    status: "접수완료 (결제 안내 예정)",
  });
}
