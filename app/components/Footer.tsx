import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border-soft">
      <div className="container-x py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 font-black tracking-tight text-lg">
              <span className="mono text-go">CODE</span>
              <span className="text-text-dim">:</span>
              <span className="mono">GO</span>
            </div>
            <p className="mt-3 text-sm text-text-muted leading-relaxed">
              시작하고, 고도화한다. 클로드코드 하나를 첫 배포부터 자동화 시스템까지 끝까지 가는 오프라인 원데이 실전 강의.
            </p>
          </div>
          <div className="flex gap-14 text-sm">
            <div className="flex flex-col gap-3">
              <span className="text-text-dim text-xs font-semibold tracking-wider">강의</span>
              <Link href="/apply?course=start" className="text-text-muted hover:text-text">스타트반</Link>
              <Link href="/apply?course=pro" className="text-text-muted hover:text-text">고도화반</Link>
              <Link href="/status" className="text-text-muted hover:text-text">신청조회</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-text-dim text-xs font-semibold tracking-wider">문의</span>
              <a href="#faq" className="text-text-muted hover:text-text">자주 묻는 질문</a>
              <span className="text-text-muted">카카오톡 채널</span>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border-soft pt-6 text-xs text-text-dim md:flex-row md:items-center md:justify-between">
          <span>© 2026 CODE:GO. All rights reserved.</span>
          <span className="mono">made with Claude Code</span>
        </div>
      </div>
    </footer>
  );
}
