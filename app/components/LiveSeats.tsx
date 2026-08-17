"use client";

import { useEffect, useState } from "react";
import type { CourseId } from "@/lib/courses";

interface SessionInfo {
  id: string;
  course: CourseId;
  date: string;
  label: string;
  capacity: number;
  remaining: number;
  soldOut: boolean;
}

const COURSE_NAME: Record<CourseId, string> = { start: "스타트반", pro: "고도화반" };

function nearest(sessions: SessionInfo[], course: CourseId) {
  const list = sessions.filter((s) => s.course === course).sort((a, b) => a.date.localeCompare(b.date));
  return list.find((s) => !s.soldOut) ?? list[list.length - 1] ?? null;
}

export default function LiveSeats({ course, compact }: { course?: CourseId; compact?: boolean }) {
  const [sessions, setSessions] = useState<SessionInfo[] | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/sessions")
      .then((r) => r.json())
      .then((d) => alive && setSessions(d.sessions))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!sessions) {
    return <div className="mono text-xs text-text-dim">잔여석 확인 중…</div>;
  }

  const courses: CourseId[] = course ? [course] : ["start", "pro"];
  const items = courses.map((c) => ({ c, s: nearest(sessions, c) })).filter((x): x is { c: CourseId; s: SessionInfo } => !!x.s);

  if (items.length === 0) return null;

  return (
    <div className={compact ? "flex flex-wrap items-center gap-x-5 gap-y-1" : "flex flex-wrap items-center justify-center gap-x-6 gap-y-2"}>
      {items.map(({ c, s }) => {
        const urgent = !s.soldOut && s.remaining <= 3;
        return (
          <div key={c} className="mono flex items-center gap-1.5 text-xs">
            <span className={`h-1.5 w-1.5 rounded-full ${s.soldOut ? "bg-text-dim" : urgent ? "bg-danger" : "bg-go"}`} />
            <span className="text-text-muted">
              {COURSE_NAME[c]} {s.label.split(" ")[0]}
            </span>
            <span className={`font-semibold ${s.soldOut ? "text-text-dim" : urgent ? "text-danger" : "text-go"}`}>
              {s.soldOut ? "마감" : urgent ? `마감임박 · 잔여 ${s.remaining}석` : `잔여 ${s.remaining}석`}
            </span>
          </div>
        );
      })}
    </div>
  );
}
