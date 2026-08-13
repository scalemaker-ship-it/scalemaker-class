import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-soft bg-bg/80 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-black tracking-tight text-lg">
          <span className="mono text-go">CODE</span>
          <span className="text-text-dim">:</span>
          <span className="mono">GO</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-text-muted md:flex">
          <a href="/#courses" className="hover:text-text transition-colors">강의</a>
          <a href="/#roadmap" className="hover:text-text transition-colors">로드맵</a>
          <a href="/#stories" className="hover:text-text transition-colors">후기</a>
          <a href="/#faq" className="hover:text-text transition-colors">FAQ</a>
          <Link href="/status" className="hover:text-text transition-colors">신청조회</Link>
        </nav>
        <Link href="/apply" className="btn btn-primary text-sm py-2.5 px-4">
          신청하기
        </Link>
      </div>
    </header>
  );
}
