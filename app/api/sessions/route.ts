import { NextResponse } from "next/server";
import { SESSIONS } from "@/lib/courses";
import { getBookedCounts } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const counts = await getBookedCounts();
  const sessions = SESSIONS.map((s) => {
    const booked = counts[s.id] || 0;
    const remaining = Math.max(0, s.capacity - booked);
    return {
      id: s.id,
      course: s.course,
      date: s.date,
      label: s.label,
      capacity: s.capacity,
      remaining,
      soldOut: remaining <= 0,
    };
  });
  return NextResponse.json({ sessions });
}
