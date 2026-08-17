export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* SCALEMAKER mark — ascending bars ("scale") on a dark tile */}
      <rect width="32" height="32" rx="7" fill="#17122a" />
      <rect x="7" y="18" width="4" height="7" rx="1.5" fill="#a78bfa" opacity="0.6" />
      <rect x="14" y="13" width="4" height="12" rx="1.5" fill="#a78bfa" opacity="0.8" />
      <rect x="21" y="7" width="4" height="18" rx="1.5" fill="#a78bfa" />
    </svg>
  );
}
