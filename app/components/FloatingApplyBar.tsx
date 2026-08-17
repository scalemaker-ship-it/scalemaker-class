"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CourseId } from "@/lib/courses";

export default function FloatingApplyBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/apply") || pathname?.startsWith("/status")) return null;

  const course: CourseId | undefined = pathname?.startsWith("/courses/pro")
    ? "pro"
    : pathname?.startsWith("/courses/start")
      ? "start"
      : undefined;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 backdrop-blur-md shadow-[0_-8px_24px_-12px_rgba(10,11,13,0.2)]">
      <div className="container-x flex items-center justify-between gap-3 py-2.5 sm:py-3">
        <span className="mono truncate text-[11px] text-text-muted sm:text-xs">
          <span className="sm:hidden">마감 임박</span>
          <span className="hidden sm:inline">선착순 마감 임박 · 지금 신청하세요</span>
        </span>
        <Link
          href={course ? `/apply?course=${course}` : "/apply"}
          className="btn btn-urgent ml-auto shrink-0 py-2.5 px-5 text-sm"
        >
          지금 신청하기
        </Link>
      </div>
    </div>
  );
}
