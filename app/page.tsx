import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LiveSeats from "./components/LiveSeats";
import AnimatedHeadlineWord from "./components/AnimatedHeadlineWord";
import TestimonialSlider from "./components/TestimonialSlider";
import { COURSE_LIST, formatKRW, type Course } from "@/lib/courses";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CourseIntro />
        <MidCta />
        <Stories />
        <Faq />
        <BottomCta />
      </main>
      <Footer />
    </>
  );
}

/* ─────────────────────────── Hero ─────────────────────────── */
function Hero() {
  return (
    <section className="band-dark grain relative overflow-hidden">
      <div className="glow-orb" aria-hidden />
      <div className="container-x relative pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="chip rise mx-auto mb-7">
            <span className="h-1.5 w-1.5 rounded-full bg-go" /> 오프라인 원데이 실전 · 소수정예
          </span>
          <h1 className="rise text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl md:text-6xl" style={{ ["--d" as string]: "80ms" }}>
            시작하고,{" "}
            <span className="relative whitespace-nowrap text-go">
              <AnimatedHeadlineWord />
              <span className="caret ml-1 font-mono text-go">_</span>
            </span>
          </h1>
          <p className="rise mx-auto mt-6 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg" style={{ ["--d" as string]: "160ms" }}>
            클로드코드 하나를 스타트반에서 <b className="text-text">첫 배포</b>까지,
            <br />
            고도화반에서 <b className="text-text">자동화 시스템</b>까지. 오늘 만들고, 오늘 배포합니다.
          </p>
          <div className="rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ ["--d" as string]: "240ms" }}>
            <Link href="/apply" className="btn btn-primary w-full sm:w-auto">
              잔여석 확인하고 선착순 신청하기
            </Link>
            <a href="#courses" className="btn btn-ghost w-full sm:w-auto">
              강의 살펴보기
            </a>
          </div>
          <div className="rise mt-6" style={{ ["--d" as string]: "300ms" }}>
            <LiveSeats />
          </div>
          <p className="rise mono mt-5 text-xs text-text-dim" style={{ ["--d" as string]: "340ms" }}>
            클로드코드 설치 · AI 바이브코딩 · 홈페이지 제작 · 마케팅 자동화 워크플로우
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Course Intro ─────────────────────────── */
function CourseIntro() {
  return (
    <section id="courses" className="border-t border-border-soft">
      <div className="container-x py-20 md:py-24">
        <SectionHead eyebrow="COURSES" title="80명의 수강생이 클로드코드로 아이디어를 실현했습니다" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {COURSE_LIST.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CourseCard({ course: c }: { course: Course }) {
  const isStart = c.accent === "start";
  const accentText = isStart ? "text-go" : "text-pro";
  const accentBorder = isStart ? "hover:border-go/50" : "hover:border-pro/50";
  const keywordLine = isStart
    ? "클로드코드 설치 · AI 바이브코딩 · 홈페이지 제작 실습"
    : "마케팅 자동화 워크플로우 · GitHub Actions 자동화 실습";
  return (
    <div className={`card anim lift flex flex-col p-7 ${accentBorder}`}>
      <div className="flex items-center justify-between">
        <span className={`mono text-xs font-semibold ${accentText}`}>{c.badge}</span>
        <span className="chip">{c.mentorRatio}</span>
      </div>
      <h3 className="mt-4 text-2xl font-black">{c.name}</h3>
      <p className={`mt-1 font-semibold ${accentText}`}>“{c.tagline}”</p>
      <p className="mt-4 text-sm leading-relaxed text-text-muted">{c.promise}</p>
      <p className="mono mt-2 text-xs text-text-dim">{keywordLine}</p>

      <div className="mono mt-5 text-xs text-text-dim">
        정원 {c.capacity}명 · {c.when} · {c.duration}
      </div>

      <div className="mt-auto flex items-end justify-between pt-7">
        <div>
          {c.earlyPrice ? (
            <>
              <div className="text-xs text-text-dim line-through">{formatKRW(c.price)}</div>
              <div className="text-2xl font-black">
                {formatKRW(c.earlyPrice)}{" "}
                <span className={`text-xs font-semibold ${accentText}`}>얼리버드</span>
              </div>
            </>
          ) : (
            <div className="text-2xl font-black">{formatKRW(c.price)}</div>
          )}
        </div>
        <div className="flex gap-2">
          <Link href={`/courses/${c.id}`} className="btn btn-ghost">
            커리큘럼 보기
          </Link>
          <Link href={`/apply?course=${c.id}`} className="btn btn-primary">
            신청하기
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Mid CTA ─────────────────────────── */
function MidCta() {
  return (
    <section className="band-dark border-t border-border-soft">
      <div className="container-x flex flex-col items-center gap-6 py-16 text-center md:py-20">
        <h2 className="anim text-2xl font-black tracking-tight sm:text-3xl">
          자리는 <span className="text-go">소수정예</span>로 한정됩니다
        </h2>
        <div className="anim">
          <LiveSeats />
        </div>
        <Link href="/apply" className="anim btn btn-primary">
          지금 신청하기
        </Link>
      </div>
    </section>
  );
}

/* ─────────────────────────── Stories ─────────────────────────── */
function Stories() {
  const stories = [
    {
      name: "카야 · 마케터",
      before: "아이디어는 많은데 개발자한테 부탁할 때마다 몇 주씩 걸렸어요.",
      after: "스타트반 당일에 캠페인 랜딩페이지를 직접 배포했어요. 이제 기획하면서 바로 만들어요.",
      tag: "스타트반",
    },
    {
      name: "니키 · 1인 창업가",
      before: "고객 문의를 매번 수동으로 정리하느라 하루가 다 갔습니다.",
      after: "고도화반에서 문의 수집→분류→알림을 GitHub Actions로 자동화했어요. 사람 손이 안 가요.",
      tag: "고도화반",
    },
    {
      name: "제이 · 사내 기획자",
      before: "‘AI로 뭔가 해보자’는 말만 반복하고 실제로는 아무것도 못 했죠.",
      after: "스타트반에서 감을 잡고 고도화반까지 오니, 팀 내부 도구를 제가 직접 만들어 운영합니다.",
      tag: "스타트 → 고도화",
    },
    {
      name: "하나 · 디자이너",
      before: "피그마 목업은 잘 만드는데, 실제로 동작하는 페이지로 옮기려면 항상 개발자를 기다려야 했어요.",
      after: "스타트반에서 배운 대로 제 목업을 직접 웹사이트로 만들어 배포했어요. 시안 승인 속도가 훨씬 빨라졌습니다.",
      tag: "스타트반",
    },
    {
      name: "민 · 프리랜서",
      before: "클로드코드 이름만 들어봤지 실제 업무에 어떻게 붙여야 할지 감이 없었어요.",
      after: "고도화반에서 배운 연동으로 클라이언트 리포트 자동화를 만들었어요. 반나절 걸리던 작업이 자동으로 돌아갑니다.",
      tag: "고도화반",
    },
    {
      name: "소이 · 스타트업 PM",
      before: "매번 개발팀에 작은 내부 도구 하나 만들어달라고 부탁하기가 눈치 보였어요.",
      after: "스타트반 → 고도화반을 거치며 이제 내부 대시보드 정도는 제가 직접 만들어서 운영합니다.",
      tag: "스타트 → 고도화",
    },
  ];
  return (
    <section id="stories" className="border-t border-border-soft bg-bg-soft">
      <div className="container-x py-20 md:py-24">
        <SectionHead eyebrow="STORIES" title="BEFORE → AFTER" />
        <div className="anim mt-12">
          <TestimonialSlider stories={stories} />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── FAQ ─────────────────────────── */
function Faq() {
  const faqs = [
    {
      q: "코딩을 아예 몰라도 되나요?",
      a: "네. 스타트반은 터미널이 처음인 분을 기준으로 설계했습니다. 대화로 만드는 클로드코드의 특성상, 코드를 직접 쓰지 못해도 결과물을 배포할 수 있습니다.",
    },
    {
      q: "노트북을 준비해야 하나요?",
      a: "네, 본인 노트북을 지참해 주세요. 신청 완료 후 사전 안내로 설치·준비물 가이드를 보내드립니다.",
    },
    {
      q: "고도화반만 바로 들어도 되나요?",
      a: "이미 클로드코드를 쓰고 계시다면 가능합니다. 고도화반은 결제 전 30분 진단 통화로 수준과 목표를 먼저 맞추기 때문에, 핏이 맞는지 함께 확인합니다.",
    },
    {
      q: "결제와 환불은 어떻게 하나요?",
      a: "신청 접수 후 카카오톡으로 결제 방법을 안내드립니다. 강의 7일 전까지 100% 환불, 이후는 규정에 따릅니다. (자세한 규정은 신청 시 안내)",
    },
    {
      q: "정원이 마감되면요?",
      a: "회차별 정원이 실시간으로 표시되며, 마감된 회차는 선택할 수 없습니다. 다음 회차나 대기 문의는 카카오톡으로 연락 주세요.",
    },
  ];
  return (
    <section id="faq" className="border-t border-border-soft">
      <div className="container-x py-20 md:py-24">
        <SectionHead eyebrow="FAQ" title="자주 묻는 질문" />
        <div className="mx-auto mt-12 max-w-2xl divide-y divide-border-soft">
          {faqs.map((f) => (
            <details key={f.q} className="group anim py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <span className="mono text-text-dim transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Bottom CTA ─────────────────────────── */
function BottomCta() {
  return (
    <section className="band-dark border-t border-border-soft">
      <div className="container-x py-20 md:py-28">
        <div className="anim anim-scale grain relative overflow-hidden rounded border border-border px-8 py-16 text-center">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            오늘 시작하고, <span className="text-go">고도화</span>하세요
          </h2>
          <p className="mx-auto mt-4 max-w-md text-text-muted">
            자리는 소수정예로 한정됩니다. 원하는 회차의 정원이 차기 전에 신청하세요.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/apply?course=start" className="btn btn-primary w-full sm:w-auto">
              스타트반 신청
            </Link>
            <Link href="/apply?course=pro" className="btn btn-ghost w-full sm:w-auto">
              고도화반 신청
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── shared ─────────────────────────── */
function SectionHead({
  eyebrow,
  title,
  left,
}: {
  eyebrow: string;
  title: string;
  left?: boolean;
}) {
  return (
    <div className={`anim ${left ? "" : "text-center"}`}>
      <div className="mono text-xs font-semibold tracking-widest text-go">{eyebrow}</div>
      <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl md:text-4xl">{title}</h2>
    </div>
  );
}
