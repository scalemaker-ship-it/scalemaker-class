"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { COURSES, formatKRW, type CourseId } from "@/lib/courses";

interface SessionInfo {
  id: string;
  course: CourseId;
  date: string;
  label: string;
  capacity: number;
  remaining: number;
  soldOut: boolean;
}

type Result = { code: string; sessionLabel: string; course: CourseId };

export default function ApplyClient() {
  const params = useSearchParams();
  const initialCourse: CourseId = params.get("course") === "pro" ? "pro" : "start";

  const [course, setCourse] = useState<CourseId>(initialCourse);
  const [sessions, setSessions] = useState<SessionInfo[] | null>(null);
  const [selected, setSelected] = useState<string>("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", note: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    fetch("/api/sessions")
      .then((r) => r.json())
      .then((d) => setSessions(d.sessions))
      .catch(() => setError("회차 정보를 불러오지 못했습니다. 새로고침 해주세요."));
  }, []);

  const courseSessions = useMemo(
    () => (sessions || []).filter((s) => s.course === course),
    [sessions, course],
  );

  const c = COURSES[course];
  const selectedSession = courseSessions.find((s) => s.id === selected);

  function pickCourse(id: CourseId) {
    setCourse(id);
    setSelected("");
    setError("");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!selected) {
      setError("신청할 회차(날짜)를 선택해 주세요.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: selected, ...form }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "신청에 실패했습니다.");
        if (res.status === 409) {
          fetch("/api/sessions").then((r) => r.json()).then((d) => setSessions(d.sessions));
          setSelected("");
        }
        return;
      }
      setResult({ code: data.code, sessionLabel: data.sessionLabel, course });
    } catch {
      setError("네트워크 오류가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) return <Confirmation result={result} />;

  return (
    <div>
      <div className="mb-8">
        <Link href="/" className="mono text-xs text-text-dim hover:text-text">← 홈으로</Link>
        <h1 className="mt-3 text-3xl font-black tracking-tight">강의 신청</h1>
        <p className="mt-2 text-text-muted">강의와 회차를 선택하고 정보를 입력하면 접수됩니다.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
        <form onSubmit={submit} className="space-y-8">
          {/* Step 1 — 강의 선택 */}
          <Step n="1" title="강의 선택">
            <div className="grid gap-3 sm:grid-cols-2">
              {(["start", "pro"] as CourseId[]).map((id) => {
                const cc = COURSES[id];
                const active = course === id;
                const isStart = cc.accent === "start";
                return (
                  <button
                    type="button"
                    key={id}
                    onClick={() => pickCourse(id)}
                    className={`card pick p-5 text-left ${active ? (isStart ? "pick-active-go" : "pick-active-pro") : ""}`}
                  >
                    {active && (
                      <span className={`pick-badge ${isStart ? "" : "pick-badge-pro"}`}>✓</span>
                    )}
                    <div className={`mono text-xs font-semibold ${isStart ? "text-go" : "text-pro"}`}>
                      {cc.badge}
                    </div>
                    <div className="mt-1 font-bold">{cc.name}</div>
                    <div className="mt-1 text-xs text-text-muted">{cc.when}</div>
                    <div className="mt-3 text-sm font-black">
                      {cc.earlyPrice ? formatKRW(cc.earlyPrice) : formatKRW(cc.price)}
                      {cc.earlyPrice && <span className="ml-1 text-xs font-semibold text-go">얼리버드</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </Step>

          {/* Step 2 — 회차 선택 */}
          <Step n="2" title="회차(날짜) 선택">
            {!sessions ? (
              <div className="text-sm text-text-muted">회차 불러오는 중…</div>
            ) : courseSessions.length === 0 ? (
              <div className="text-sm text-text-muted">현재 열린 회차가 없습니다. 카카오톡으로 문의해 주세요.</div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {courseSessions.map((s) => {
                  const active = selected === s.id;
                  const low = s.remaining > 0 && s.remaining <= 3;
                  const isStart = course === "start";
                  return (
                    <button
                      type="button"
                      key={s.id}
                      disabled={s.soldOut}
                      onClick={() => { setSelected(s.id); setError(""); }}
                      className={`card pick flex items-center justify-between p-4 text-left ${
                        s.soldOut ? "" : active ? (isStart ? "pick-active-go" : "pick-active-pro") : ""
                      }`}
                    >
                      {active && !s.soldOut && (
                        <span className={`pick-badge ${isStart ? "" : "pick-badge-pro"}`}>✓</span>
                      )}
                      <div>
                        <div className="font-semibold">{s.label}</div>
                        <div className="mt-0.5 text-xs text-text-muted">정원 {s.capacity}명</div>
                      </div>
                      <div className="text-right">
                        {s.soldOut ? (
                          <span className="mono text-xs text-text-dim">마감</span>
                        ) : (
                          <span className={`mono text-xs font-semibold ${low ? "text-danger" : "text-go"}`}>
                            {low ? `마감임박 ${s.remaining}석` : `잔여 ${s.remaining}석`}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </Step>

          {/* Step 3 — 신청 정보 */}
          <Step n="3" title="신청자 정보">
            <div className="space-y-4">
              <Field label="이름" required>
                <input
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="홍길동"
                  required
                />
              </Field>
              <Field label="연락처 (휴대폰)" required>
                <input
                  className="input"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="010-1234-5678"
                  inputMode="numeric"
                  required
                />
              </Field>
              <Field label="이메일" required>
                <input
                  className="input"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  required
                />
              </Field>
              <Field label={course === "pro" ? "사전진단 — 어떤 문제를 AI 바이브코딩 or 클로드코드로 해결하고 싶나요?" : "사전 질문 (선택) — 무엇을 만들고 싶나요?"}>
                <textarea
                  className="input min-h-24 resize-y"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder={course === "pro" ? "예: 고객 문의 수집·분류를 자동화하고 싶어요." : "예: 내 가게 소개 랜딩페이지를 만들고 싶어요."}
                />
              </Field>
            </div>
          </Step>

          {error && (
            <div className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
              {error}
            </div>
          )}

          <button type="submit" disabled={submitting} className="btn btn-primary w-full disabled:opacity-60">
            {submitting ? "접수 중…" : "신청 접수하기"}
          </button>
          <p className="text-center text-xs text-text-dim">
            접수 후 카카오톡으로 결제·준비 안내를 드립니다. 결제 완료 시 신청이 확정됩니다.
          </p>
        </form>

        {/* 요약 사이드바 */}
        <aside className="card sticky top-24 p-6">
          <div className="mono text-xs font-semibold tracking-widest text-go">SUMMARY</div>
          <h3 className="mt-3 text-lg font-black">{c.name}</h3>
          <p className="mt-1 text-sm text-text-muted">“{c.tagline}”</p>
          <dl className="mt-5 space-y-3 text-sm">
            <Row label="회차" value={selectedSession ? selectedSession.label : "회차를 선택하세요"} muted={!selectedSession} />
            <Row label="정원" value={`${c.capacity}명 · ${c.mentorRatio}`} />
            <Row label="시간" value={`${c.when} (${c.duration})`} />
          </dl>
          <div className="mt-5 border-t border-border-soft pt-5">
            <div className="flex items-end justify-between">
              <span className="text-sm text-text-muted">수강료</span>
              <div className="text-right">
                {c.earlyPrice && <div className="text-xs text-text-dim line-through">{formatKRW(c.price)}</div>}
                <div className="text-xl font-black">{formatKRW(c.earlyPrice ?? c.price)}</div>
              </div>
            </div>
          </div>
          <div className="mt-4 rounded-lg bg-surface-2 px-3 py-2 text-xs text-text-muted">
            🎁 {c.outcome}
          </div>
        </aside>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: var(--surface-2);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 11px 14px;
          font-size: 14px;
          color: var(--text);
          outline: none;
          transition: border-color .15s ease;
        }
        .input::placeholder { color: var(--text-dim); }
        .input:focus { border-color: var(--go); }
      `}</style>
    </div>
  );
}

function Confirmation({ result }: { result: Result }) {
  const c = COURSES[result.course];
  return (
    <div className="mx-auto max-w-xl py-10 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-go/15 text-3xl">✅</div>
      <h1 className="mt-6 text-3xl font-black tracking-tight">신청이 접수되었습니다</h1>
      <p className="mt-3 text-text-muted">
        곧 카카오톡으로 결제·준비 안내를 드립니다. 결제가 완료되면 신청이 확정됩니다.
      </p>

      <div className="card mt-8 p-6 text-left">
        <Row label="강의" value={c.name} />
        <div className="my-3 border-t border-border-soft" />
        <Row label="회차" value={result.sessionLabel} />
        <div className="my-3 border-t border-border-soft" />
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-muted">접수번호</span>
          <span className="mono rounded-lg bg-surface-2 px-3 py-1 text-lg font-bold text-go">{result.code}</span>
        </div>
      </div>
      <p className="mt-3 text-xs text-text-dim">
        접수번호는 <Link href="/status" className="text-go underline">신청조회</Link>에서 상태 확인에 사용됩니다. 캡처해 두세요.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/status" className="btn btn-ghost">신청 조회하기</Link>
        <Link href="/" className="btn btn-primary">홈으로</Link>
      </div>
    </div>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-4 flex items-center gap-3">
        <span className="mono flex h-7 w-7 items-center justify-center rounded-full border border-go text-xs font-bold text-go">
          {n}
        </span>
        <h2 className="text-lg font-bold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-text-muted">
        {label} {required && <span className="text-danger">*</span>}
      </span>
      {children}
    </label>
  );
}

function Row({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-sm text-text-muted">{label}</span>
      <span className={`text-right text-sm font-medium ${muted ? "text-text-dim" : "text-text"}`}>{value}</span>
    </div>
  );
}
