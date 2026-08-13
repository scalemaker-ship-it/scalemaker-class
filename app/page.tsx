import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { COURSE_LIST, formatKRW, type Course } from "@/lib/courses";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Why />
        <Roadmap />
        <Courses />
        <Stories />
        <Instructor />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

/* ─────────────────────────── Hero ─────────────────────────── */
function Hero() {
  return (
    <section className="grain relative overflow-hidden">
      <div className="glow-orb" aria-hidden />
      <div className="container-x relative pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="mx-auto max-w-3xl text-center">
          <span className="chip rise mx-auto mb-7">
            <span className="h-1.5 w-1.5 rounded-full bg-go" /> 오프라인 원데이 실전 · 소수정예
          </span>
          <h1 className="rise text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl md:text-6xl" style={{ ["--d" as string]: "80ms" }}>
            시작하고,{" "}
            <span className="relative whitespace-nowrap text-go">
              고도화한다
              <span className="caret ml-1 font-mono text-go">_</span>
            </span>
          </h1>
          <p className="rise mx-auto mt-6 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg" style={{ ["--d" as string]: "160ms" }}>
            이것저것 다 배우다 아무것도 못 만드는 강의는 그만.
            <br className="hidden sm:block" />
            <b className="text-text">클로드코드 하나</b>를 스타트반에서{" "}
            <b className="text-text">첫 배포</b>까지, 고도화반에서{" "}
            <b className="text-text">자동화 시스템</b>까지. 오늘 만들고, 오늘 배포합니다.
          </p>
          <div className="rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ ["--d" as string]: "240ms" }}>
            <Link href="/apply?course=start" className="btn btn-primary w-full sm:w-auto">
              🟢 스타트반 신청하기
            </Link>
            <Link href="/apply?course=pro" className="btn btn-ghost w-full sm:w-auto">
              🔵 고도화반 신청하기
            </Link>
          </div>
          <p className="rise mono mt-5 text-xs text-text-dim" style={{ ["--d" as string]: "320ms" }}>
            $ claude &nbsp;→&nbsp; build &nbsp;→&nbsp; deploy &nbsp;→&nbsp; 🚀 오늘 안에
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border bg-border">
          {[
            { k: "원데이", v: "하루 안에 배포" },
            { k: "1 : 6", v: "밀착 멘토링" },
            { k: "2단계", v: "스타트 → 고도화" },
          ].map((s, i) => (
            <div key={s.k} className="rise bg-surface px-4 py-6 text-center" style={{ ["--d" as string]: `${400 + i * 70}ms` }}>
              <div className="text-2xl font-black text-text sm:text-3xl">{s.k}</div>
              <div className="mt-1 text-xs text-text-muted sm:text-sm">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Why ─────────────────────────── */
function Why() {
  const items = [
    {
      icon: "🎯",
      title: "딱 하나를, 끝까지",
      desc: "이 도구 저 도구 맛보기 말고 클로드코드 하나를 스타트→고도화 2단계로 완성합니다. 배우고 끝이 아니라, 계속 성장하는 경로를 드립니다.",
    },
    {
      icon: "🚀",
      title: "오늘 만들고, 오늘 배포",
      desc: "이론만 듣고 집에 가지 않습니다. 원데이 안에 내 손으로 실제 작동하는 결과물을 공개 URL로 배포하고 돌아갑니다.",
    },
    {
      icon: "🛠️",
      title: "실전가가 직접 전수",
      desc: "유튜브·자동화 파이프라인을 실제로 굴리는 운영자가, 현장에서 쓰는 워크플로우를 그대로 알려줍니다. 교과서가 아닌 실전.",
    },
  ];
  return (
    <section className="border-t border-border-soft bg-bg-soft">
      <div className="container-x py-20 md:py-24">
        <SectionHead eyebrow="WHY CODE:GO" title="왜 다른가" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((it) => (
            <div key={it.title} className="card lift anim p-7">
              <div className="text-3xl">{it.icon}</div>
              <h3 className="mt-5 text-lg font-bold">{it.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Roadmap ─────────────────────────── */
function Roadmap() {
  return (
    <section id="roadmap" className="border-t border-border-soft">
      <div className="container-x py-20 md:py-24">
        <SectionHead eyebrow="ROADMAP" title="한 번에 끝내지 않습니다. 계단으로 올라갑니다." />
        <div className="mt-12 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
          <RoadStep
            accent="start"
            badge="STEP 1"
            name="스타트반"
            headline="만들 줄 아는 사람이 된다"
            points={["클로드코드 설치·환경", "대화로 만드는 감각", "첫 웹사이트 배포"]}
          />
          <div className="anim hidden items-center justify-center md:flex">
            <div className="mono text-2xl text-text-dim">→</div>
          </div>
          <RoadStep
            accent="pro"
            badge="STEP 2"
            name="고도화반"
            headline="시스템으로 자동화하는 사람이 된다"
            points={["스킬·에이전트·MCP", "API·DB·크론 연동", "GitHub Actions 자동화"]}
          />
        </div>
      </div>
    </section>
  );
}

function RoadStep({
  accent,
  badge,
  name,
  headline,
  points,
}: {
  accent: "start" | "pro";
  badge: string;
  name: string;
  headline: string;
  points: string[];
}) {
  const color = accent === "start" ? "text-go" : "text-pro";
  const dot = accent === "start" ? "bg-go" : "bg-pro";
  return (
    <div className="card lift anim p-7">
      <span className={`mono text-xs font-semibold ${color}`}>{badge}</span>
      <h3 className="mt-2 text-xl font-black">{name}</h3>
      <p className="mt-1 text-sm text-text-muted">{headline}</p>
      <ul className="mt-5 space-y-2.5">
        {points.map((p) => (
          <li key={p} className="flex items-center gap-2.5 text-sm text-text">
            <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────────────────────── Courses ─────────────────────────── */
function Courses() {
  return (
    <section id="courses" className="border-t border-border-soft bg-bg-soft">
      <div className="container-x py-20 md:py-24">
        <SectionHead eyebrow="COURSES" title="두 개의 강의, 하나의 여정" />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {COURSE_LIST.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
        <div className="anim mx-auto mt-8 flex max-w-2xl flex-col items-center justify-between gap-4 rounded-2xl border border-go/30 bg-surface px-6 py-5 sm:flex-row">
          <div>
            <div className="font-bold">두 강의 묶음 패키지</div>
            <div className="text-sm text-text-muted">스타트반 + 고도화반을 함께 · 9만원 할인</div>
          </div>
          <div className="text-right">
            <span className="mr-2 text-sm text-text-dim line-through">780,000원</span>
            <span className="text-xl font-black text-go">690,000원</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CourseCard({ course: c }: { course: Course }) {
  const isStart = c.accent === "start";
  const accentText = isStart ? "text-go" : "text-pro";
  const accentBorder = isStart ? "hover:border-go/50" : "hover:border-pro/50";
  return (
    <div className={`card anim lift flex flex-col p-7 ${accentBorder}`}>
      <div className="flex items-center justify-between">
        <span className={`mono text-xs font-semibold ${accentText}`}>{c.badge}</span>
        <span className="chip">{c.mentorRatio}</span>
      </div>
      <h3 className="mt-4 text-2xl font-black">{c.name}</h3>
      <p className={`mt-1 font-semibold ${accentText}`}>“{c.tagline}”</p>
      <p className="mt-4 text-sm leading-relaxed text-text-muted">{c.promise}</p>

      <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <Meta label="대상" value={c.audience} span />
        <Meta label="일정" value={c.when} span />
        <Meta label="정원" value={`${c.capacity}명`} />
        <Meta label="시간" value={c.duration} />
      </dl>

      <div className="mt-6 border-t border-border-soft pt-5">
        <div className="text-xs font-semibold tracking-wider text-text-dim">커리큘럼</div>
        <ol className="mt-3 space-y-2.5">
          {c.curriculum.map((s) => (
            <li key={s.step} className="flex gap-3">
              <span className={`mono text-xs font-semibold ${accentText} pt-0.5`}>{s.step}</span>
              <div>
                <div className="text-sm font-semibold">{s.title}</div>
                <div className="text-xs text-text-muted">{s.desc}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6 rounded-xl border border-border-soft bg-surface-2 px-4 py-3 text-sm">
        <span className="text-text-dim">🎁 가져가는 것 · </span>
        <span className="text-text">{c.outcome}</span>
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
        <Link
          href={`/apply?course=${c.id}`}
          className={isStart ? "btn btn-primary" : "btn btn-ghost"}
        >
          신청하기
        </Link>
      </div>
    </div>
  );
}

function Meta({ label, value, span }: { label: string; value: string; span?: boolean }) {
  return (
    <div className={span ? "col-span-2" : ""}>
      <dt className="text-xs text-text-dim">{label}</dt>
      <dd className="mt-0.5 text-text">{value}</dd>
    </div>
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
  ];
  return (
    <section id="stories" className="border-t border-border-soft">
      <div className="container-x py-20 md:py-24">
        <SectionHead eyebrow="STORIES" title="BEFORE → AFTER" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {stories.map((s) => (
            <figure key={s.name} className="card lift anim flex flex-col p-6">
              <span className="chip self-start">{s.tag}</span>
              <blockquote className="mt-5 space-y-3 text-sm leading-relaxed">
                <p className="text-text-muted">
                  <span className="mono mr-1.5 text-danger">before</span>
                  {s.before}
                </p>
                <p className="text-text">
                  <span className="mono mr-1.5 text-go">after</span>
                  {s.after}
                </p>
              </blockquote>
              <figcaption className="mt-6 border-t border-border-soft pt-4 text-sm font-semibold text-text-muted">
                {s.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Instructor ─────────────────────────── */
function Instructor() {
  return (
    <section className="border-t border-border-soft bg-bg-soft">
      <div className="container-x py-20 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHead eyebrow="WHO TEACHES" title="교과서가 아니라, 실제로 굴리는 사람" left />
            <p className="anim mt-6 text-base leading-relaxed text-text-muted">
              유튜브 콘텐츠 제작, 다중 플랫폼 업로드, 블로그·스레드 자동 게시까지 —
              클로드코드로 <b className="text-text">실제 매일 돌아가는 자동화</b>를 직접 운영합니다.
              강의에서 보여주는 워크플로우는 예시가 아니라, 지금 현장에서 쓰는 그대로입니다.
            </p>
            <ul className="anim mt-6 space-y-2.5 text-sm">
              {[
                "여러 채널·플랫폼 콘텐츠 파이프라인 실운영",
                "스킬·서브에이전트·MCP·GitHub Actions 실전 구성",
                "‘만드는 법’이 아니라 ‘계속 굴러가게 만드는 법’을 전수",
              ].map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-text">
                  <span className="text-go">✓</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="card anim lift p-8">
            <div className="mono text-xs text-text-dim"># now running</div>
            <div className="mt-4 space-y-3">
              {[
                ["콘텐츠 자동 제작", "매일"],
                ["다중 플랫폼 업로드", "자동"],
                ["블로그·스레드 게시", "스케줄"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between border-b border-border-soft pb-3 text-sm last:border-0">
                  <span className="text-text-muted">{k}</span>
                  <span className="mono text-go">{v}</span>
                </div>
              ))}
            </div>
          </div>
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

/* ─────────────────────────── Final CTA ─────────────────────────── */
function FinalCta() {
  return (
    <section className="border-t border-border-soft">
      <div className="container-x py-20 md:py-28">
        <div className="anim anim-scale grain relative overflow-hidden rounded-3xl border border-border bg-surface px-8 py-16 text-center">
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
