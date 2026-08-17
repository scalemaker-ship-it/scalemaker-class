"use client";

import { useRef } from "react";

export interface Story {
  name: string;
  before: string;
  after: string;
  tag: string;
}

export default function TestimonialSlider({ stories }: { stories: Story[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCard(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = (card?.offsetWidth ?? 320) + 20;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  return (
    <div>
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-pl-5 pb-2"
      >
        {stories.map((s) => (
          <figure
            key={s.name}
            data-card
            className="card lift flex w-[82%] shrink-0 snap-start flex-col p-6 sm:w-[360px]"
          >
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
      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="이전 후기"
          className="btn btn-ghost h-10 w-10 p-0 text-base"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="다음 후기"
          className="btn btn-ghost h-10 w-10 p-0 text-base"
        >
          →
        </button>
      </div>
    </div>
  );
}
