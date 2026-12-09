"use client";
import { useState } from "react";

const INK = "#0f0f0f";
const sw = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

function Ill({ k, on }: { k: string; on: boolean }) {
  return (
    <svg viewBox="0 0 140 110" fill="none" {...sw} className={`ill-svg${on ? " on" : ""}`}>
      {k === "DISCOVER" && (<>
        <g className="n1"><rect x="14" y="14" width="46" height="40" fill="#fffbf5" /><path d="M24 28h26M24 38h16" /></g>
        <g className="n2"><rect x="70" y="30" width="46" height="40" fill="#ddf35b" /><path d="M80 44h26M80 54h14" /></g>
        <g className="n3"><rect x="34" y="58" width="46" height="40" fill="#ffc9e2" /><path d="M44 72h26M44 82h18" /></g>
      </>)}
      {k === "DEVELOP" && (<>
        <rect x="20" y="16" width="100" height="78" rx="8" fill="#fffbf5" />
        <g className="n1"><path d="M48 44l-14 12 14 12" /></g><g className="n2"><path d="M92 44l14 12-14 12" /></g><g className="n3"><path d="M76 38l-12 36" /></g>
      </>)}
      {k === "VALIDATE" && (<>
        <circle cx="70" cy="55" r="38" fill="#fffbf5" />
        <path className="n1" d="M50 56l14 14 28-30" strokeWidth="6" />
      </>)}
      {k === "DELIVER" && (<g className="n1"><path d="M70 12c22 14 28 40 14 70H56C42 52 48 26 70 12z" fill="#fffbf5" /><circle cx="70" cy="44" r="9" fill="#ff4d9d" /><path d="M56 82l-10 14M84 82l10 14M70 86v18" /></g>)}
    </svg>
  );
}

export type Step = { n: string; step: string; title: string; text: string; chip: string; tags: string[]; color: string };

export default function Process({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="proc">
      {steps.map((s) => {
        const on = active === s.n;
        return (
          <button
            type="button"
            key={s.n}
            className={`pcard bg-${s.color}${s.color === "purple" ? " purple" : ""}${on ? " is-on" : ""}`}
            onClick={() => setActive(on ? null : s.n)}
            onMouseEnter={() => setActive(s.n)}
            onMouseLeave={() => setActive(null)}
            aria-pressed={on}
          >
            <div className="lbl">{s.n} / {s.step}</div>
            <div className="ill"><Ill k={s.step} on={on} /></div>
            <span className="cb">{on ? "✓ " : ""}{s.chip}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="tg">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </button>
        );
      })}
    </div>
  );
}
