import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import LiveSeats from "@/app/components/LiveSeats";
import { COURSES, formatKRW, type CourseId } from "@/lib/courses";

export function generateStaticParams() {
  return Object.keys(COURSES).map((id) => ({ id }));
}

export async function generateMetadata(props: PageProps<"/courses/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const course = COURSES[id as CourseId];
  if (!course) return {};

  const title =
    course.id === "start"
      ? "클로드코드 스타트반 — 클로드코드 설치부터 홈페이지 제작까지 | 스케일메이커 SCALEMAKER"
      : "클로드코드 고도화반 — 마케팅 자동화 워크플로우 실습 | 스케일메이커 SCALEMAKER";
  const description =
    course.id === "start"
      ? "AI 바이브코딩으로 배우는 클로드코드 설치·홈페이지 제작 원데이 오프라인 강의. 코딩을 몰라도 하루 만에 웹사이트를 직접 배포합니다."
      : "GitHub Actions 자동화, 마케팅 자동화 워크플로우까지 배우는 클로드코드 심화 오프라인 강의. 1:1 코드 리뷰 포함.";

  return {
    title,
    description,
    alternates: { canonical: `/courses/${course.id}` },
    openGraph: { title, description, url: `/courses/${course.id}` },
  };
}

export default async function CoursePage(props: PageProps<"/courses/[id]">) {
  const { id } = await props.params;
  const course = COURSES[id as CourseId];
  if (!course) notFound();

  const isStart = course.accent === "start";
  const accentText = isStart ? "text-go" : "text-pro";
  const keywordLine = isStart
    ? "클로드코드 설치 · AI 바이브코딩 · 홈페이지 제작 실습"
    : "마케팅 자동화 워크플로우 · GitHub Actions 자동화 실습";

  return (
    <>
      <Header />
      <main>
        <section className="band-dark border-b border-border-soft">
          <div className="container-x py-16 md:py-20">
            <Link href="/#courses" className="mono text-xs text-text-dim hover:text-text">
              ← 강의 목록으로
            </Link>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className={`mono text-xs font-semibold ${accentText}`}>{course.badge}</span>
              <span className="chip">{course.mentorRatio}</span>
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">{course.name}</h1>
            <p className={`mt-2 text-lg font-semibold ${accentText}`}>“{course.tagline}”</p>
            <p className="mt-4 max-w-xl text-text-muted leading-relaxed">{course.promise}</p>
            <p className="mono mt-2 text-xs text-text-dim">{keywordLine}</p>

            <div className="mono mt-6 text-sm text-text-muted">
              정원 {course.capacity}명 · {course.when} · {course.duration}
            </div>

            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href={`/apply?course=${course.id}`} className="btn btn-primary w-full sm:w-auto">
                {formatKRW(course.price)} · 신청하기
              </Link>
              <LiveSeats course={course.id} />
            </div>
          </div>
        </section>

        {/* 이런 분께 추천합니다 + 얻어가는 것 (compact, side by side) */}
        <section className="border-b border-border-soft bg-bg-soft">
          <div className="container-x py-10 md:py-14">
            <div className="grid gap-8 md:grid-cols-2 md:gap-12">
              <div>
                <div className="mono text-xs font-semibold tracking-widest text-go">FOR YOU</div>
                <h2 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">이런 분께 추천합니다</h2>
                <ul className="mt-5 space-y-3">
                  {course.recommendFor.map((r) => (
                    <li key={r.text} className="flex items-start gap-3 text-sm font-medium leading-snug">
                      <span className="text-xl leading-none">{r.icon}</span>
                      <span className="pt-0.5">{r.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mono text-xs font-semibold tracking-widest text-go">TAKEAWAYS</div>
                <h2 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">이 강의에서 얻어갑니다</h2>
                <ul className="mt-5 space-y-3">
                  {course.takeaways.map((t) => (
                    <li key={t.text} className="flex items-start gap-3 text-sm font-bold leading-snug">
                      <span className="text-xl leading-none">{t.icon}</span>
                      <span className="pt-0.5">{t.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 커리큘럼 */}
        <section className="border-b border-border-soft">
          <div className="container-x py-16 md:py-20">
            <div className="mono text-xs font-semibold tracking-widest text-go">TIMETABLE</div>
            <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">당일 시간표</h2>
            <ol className="mt-8 overflow-hidden rounded border border-border-soft">
              {course.curriculum.map((s) => (
                <li
                  key={s.time + s.title}
                  className={`flex flex-col gap-1 border-b border-border-soft px-5 py-4 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-6 ${
                    s.isBreak ? "bg-bg-soft" : "bg-surface"
                  }`}
                >
                  <span className={`mono w-full shrink-0 text-xs font-bold sm:w-28 ${s.isBreak ? "text-text-dim" : accentText}`}>
                    {s.time}
                  </span>
                  <div>
                    <div className={`font-bold ${s.isBreak ? "text-text-dim" : ""}`}>
                      {s.isBreak ? `☕ ${s.title}` : s.title}
                    </div>
                    {s.desc && <div className="mt-1 text-sm text-text-muted">{s.desc}</div>}
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 rounded border border-border-soft bg-surface-2 px-5 py-4 text-sm">
              <span className="text-text-dim">🎁 가져가는 것 · </span>
              <span className="font-medium text-text">{course.outcome}</span>
            </div>
          </div>
        </section>

        {/* 신청 CTA */}
        <section className="band-dark">
          <div className="container-x flex flex-col items-center gap-6 py-16 text-center md:py-20">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{course.name}, 지금 신청하세요</h2>
            <LiveSeats course={course.id} />
            <Link href={`/apply?course=${course.id}`} className="btn btn-primary">
              잔여석 확인하고 선착순 신청하기
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
