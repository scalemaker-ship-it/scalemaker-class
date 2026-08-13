"use client";

import { useState } from "react";

interface StatusResult {
  code: string;
  courseName: string;
  sessionLabel: string;
  name: string;
  createdAt: string;
  status: string;
}

export default function StatusClient() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<StatusResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function lookup(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setResult(null);
    if (!code.trim()) {
      setError("접수번호를 입력해 주세요.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/status?code=${encodeURIComponent(code.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "조회에 실패했습니다.");
        return;
      }
      setResult(data);
    } catch {
      setError("네트워크 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-8">
      <form onSubmit={lookup} className="flex gap-3">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="예: CG-AB121234"
          className="flex-1 rounded-xl border border-border bg-surface-2 px-4 py-3 font-mono text-sm text-text outline-none transition-colors focus:border-go placeholder:text-text-dim"
        />
        <button type="submit" disabled={loading} className="btn btn-primary disabled:opacity-60">
          {loading ? "조회 중…" : "조회"}
        </button>
      </form>

      {error && (
        <div className="mt-4 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      {result && (
        <div className="card mt-6 p-6">
          <div className="flex items-center justify-between">
            <span className="chip">
              <span className="h-1.5 w-1.5 rounded-full bg-go" /> {result.status}
            </span>
            <span className="mono text-sm font-bold text-go">{result.code}</span>
          </div>
          <dl className="mt-5 space-y-3 text-sm">
            <Row label="강의" value={result.courseName} />
            <Row label="회차" value={result.sessionLabel} />
            <Row label="신청자" value={maskName(result.name)} />
            <Row label="접수일" value={new Date(result.createdAt).toLocaleString("ko-KR")} />
          </dl>
        </div>
      )}
    </div>
  );
}

function maskName(name: string) {
  if (name.length <= 1) return name;
  if (name.length === 2) return name[0] + "*";
  return name[0] + "*".repeat(name.length - 2) + name[name.length - 1];
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border-soft pb-3 last:border-0 last:pb-0">
      <span className="text-text-muted">{label}</span>
      <span className="text-right font-medium text-text">{value}</span>
    </div>
  );
}
