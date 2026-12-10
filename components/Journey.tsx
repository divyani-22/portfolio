"use client";
import { useEffect, useRef, useState } from "react";
import { ExpertiseArt } from "./art";

type Item = { n: string; step: string; title: string; text: string; tags: string; color: string; art: number };
const D = "M140 0 L140 125 C140 250 860 250 860 375 S140 500 140 625 S860 750 860 875 L860 1000";
const DM = "M40 0 C40 70 26 85 40 125 S53 250 40 375 S26 500 40 625 S53 750 40 875 S40 970 40 1000";
const DOTS = [[14, 12.5], [86, 37.5], [14, 62.5], [86, 87.5]];
const DOTS_M = [[4, 12.5], [4, 37.5], [4, 62.5], [4, 87.5]];

export default function Journey({ items }: { items: Item[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [seen, setSeen] = useState<boolean[]>(items.map(() => false));

  useEffect(() => {
    const el = box.current; if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect(); const vh = window.innerHeight;
      // progress: path head follows a line ~60% down the viewport
      const v = (vh * 0.6 - r.top) / r.height;
      setP(reduce ? 1 : Math.min(1, Math.max(0, v)));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const stops = el.querySelectorAll<HTMLElement>("[data-stop]");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { const i = Number((e.target as HTMLElement).dataset.stop); setSeen((s) => s.map((x, k) => (k === i ? true : x))); }
    }), { threshold: 0.35 });
    stops.forEach((s) => io.observe(s));
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const Path = ({ d, w1, w2, cls }: { d: string; w1: number; w2: number; cls: string }) => (
    <svg className={`jr-svg ${cls}`} viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden>
      <path d={d} fill="none" stroke="#0f0f0f" strokeWidth={w1 + 3} opacity=".075" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={d} fill="none" stroke="#0f0f0f" strokeWidth="1.5" strokeDasharray="3 8" opacity=".22" vectorEffect="non-scaling-stroke" />
      <path d={d} fill="none" stroke="var(--pink)" strokeWidth={w2} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} vectorEffect="non-scaling-stroke" />
    </svg>
  );
  const Dots = ({ pts, cls }: { pts: number[][]; cls: string }) => (
    <div className={`jr-dots ${cls}`} aria-hidden>
      {pts.map(([x, y], i) => <i key={i} className={p >= (i * 2 + 1) / 8 - 0.04 ? "on" : ""} style={{ left: `${x}%`, top: `${y}%` }} />)}
    </div>
  );

  return (
    <div className="jr" ref={box}>
      <Path d={D} w1={9} w2={9} cls="jr-d" /><Dots pts={DOTS} cls="jr-d" />
      <Path d={DM} w1={4} w2={4} cls="jr-m" /><Dots pts={DOTS_M} cls="jr-m" />
      <div className="jr-stops">
        {items.map((e, i) => (
          <div key={e.n} data-stop={i} className={`jr-stop ${i % 2 ? "left" : "right"}${seen[i] ? " in" : ""}`}>
            <article className="jr-art">
              <div className={`jr-sticker bg-${e.color === "pink" && e.n === "04" ? "hotpink" : e.color}`}><ExpertiseArt i={e.art} /></div>
              <div className="jr-text">
                <div className="jr-num"><b>{e.n}</b><span>{e.step}</span></div>
                <h3>{e.title}</h3>
                <div className="jr-pop">{e.text}</div>
                <div className="jr-skills">{e.tags}</div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
