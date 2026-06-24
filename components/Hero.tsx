import type { ReactNode } from "react";
import { content } from "@/lib/content";

function highlight(title: string, words: string[]): ReactNode {
  const clean = (words || []).filter(Boolean);
  if (clean.length === 0) return title;
  const escaped = clean.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "g");
  return title.split(re).map((part, i) =>
    clean.includes(part) ? (
      <span key={i} className="gradient-text">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default function Hero() {
  const c = content;
  return (
    <section className="container-px pt-20 pb-16 text-center md:pt-28">
      <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-muted">
        {c.heroBadge}
      </span>
      <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
        {highlight(c.heroTitle, c.heroHighlightedWords)}
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">{c.heroSubtitle}</p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <a href="#pricing" className="btn-primary">
          {c.primaryCTA}
        </a>
        <a href="#how" className="btn-ghost">
          {c.secondaryCTA}
        </a>
      </div>
      <div className="mx-auto mt-16 max-w-5xl">
        <div className="card aspect-[16/9] w-full bg-gradient-to-b from-white/[0.06] to-transparent shadow-glow" />
      </div>
    </section>
  );
}
