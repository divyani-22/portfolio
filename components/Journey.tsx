"use client";
import { useEffect, useRef, useState } from "react";
import { JourneyArt } from "./art";

type Item = { n: string; step: string; title: string; text: string; tags: string; color: string; art: number };
// stop positions as fractions of the box: x swings left/right on desktop, stays at the edge on phones
const STOP_Y = [0.125, 0.375, 0.625, 0.875];

function buildPath(w: number, h: number) {
  const phone = window.matchMedia("(max-width: 900px)").matches;
  if (phone) {
    const x = w * 0.04, a = Math.min(6, x * 0.5);
    let d = `M${x} 0`;
    for (let i = 0; i < 8; i++) {
      const y0 = (h * i) / 8, y1 = (h * (i + 1)) / 8, s = i % 2 ? -a : a;
      d += ` C${x + s} ${y0 + (y1 - y0) / 3} ${x + s} ${y0 + ((y1 - y0) * 2) / 3} ${x} ${y1}`;
    }
    return { d, xs: [x, x, x, x], w: 5 };
  }
  const L = w * 0.14, R = w * 0.86, y = (f: number) => h * f;
  return {
    d: `M${L} 0 L${L} ${y(0.125)} C${L} ${y(0.25)} ${R} ${y(0.25)} ${R} ${y(0.375)} S${L} ${y(0.5)} ${L} ${y(0.625)} S${R} ${y(0.75)} ${R} ${y(0.875)} L${R} ${h}`,
    xs: [L, R, L, R], w: 9,
  };
}

export default function Journey({ items }: { items: Item[] }) {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const [geo, setGeo] = useState<{ d: string; xs: number[]; w: number; W: number; H: number } | null>(null);
  const [seen, setSeen] = useState<boolean[]>(items.map(() => false));

  // draw the road in real pixels, and redraw when the layout changes size
  useEffect(() => {
    const el = box.current; if (!el) return;
    const measure = () => { const W = el.clientWidth, H = el.clientHeight; setGeo({ ...buildPath(W, H), W, H }); };
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = box.current; if (!el) return;
    const stops = el.querySelectorAll<HTMLElement>("[data-stop]");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { const i = Number((e.target as HTMLElement).dataset.stop); setSeen((s) => s.map((x, k) => (k === i ? true : x))); }
    }), { threshold: 0.35 });
    stops.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // the tip of the pink line sits at 62% of the screen height; dots light as the tip reaches them
  useEffect(() => {
    const el = box.current, path = line.current; if (!el || !path || !geo) return;
    const total = path.getTotalLength();
    const dots = Array.from(el.querySelectorAll<HTMLElement>(".jr-dots i"));
    // the road only ever goes down, so each height matches exactly one length
    const lengthAt = (y: number) => {
      let lo = 0, hi = total;
      for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (path.getPointAtLength(m).y < y) lo = m; else hi = m; }
      return hi;
    };
    const paint = (y: number) => {
      const len = y >= geo.H ? total : y <= 0 ? 0 : lengthAt(y);
      path.style.strokeDasharray = `${len} ${total + 20}`;
      path.style.visibility = len > 0 ? "visible" : "hidden";
      dots.forEach((dot, i) => dot.classList.toggle("on", y >= geo.H * STOP_Y[i] - 1));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { paint(geo.H); return; }
    const target = () => Math.min(geo.H, Math.max(0, window.innerHeight * 0.62 - el.getBoundingClientRect().top));
    let y = target(), raf = 0;
    const step = () => {
      const t = target();
      y += (t - y) * 0.28;
      if (Math.abs(t - y) < 0.5) { y = t; raf = 0; } else raf = requestAnimationFrame(step);
      paint(y);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
    paint(y);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => { window.removeEventListener("scroll", kick); window.removeEventListener("resize", kick); cancelAnimationFrame(raf); };
  }, [geo]);

  return (
    <div className="jr" ref={box}>
      {geo && (
        <>
          <svg className="jr-svg" viewBox={`0 0 ${geo.W} ${geo.H}`} aria-hidden>
            <path d={geo.d} fill="none" stroke="#0f0f0f" strokeWidth={geo.w + 3} opacity=".075" strokeLinecap="round" />
            <path d={geo.d} fill="none" stroke="#0f0f0f" strokeWidth="1.5" strokeDasharray="3 8" opacity=".22" />
            <path ref={line} d={geo.d} fill="none" stroke="var(--pink)" strokeWidth={geo.w} strokeLinecap="round" style={{ visibility: "hidden" }} />
          </svg>
          <div className="jr-dots" aria-hidden>
            {geo.xs.map((x, i) => <i key={i} style={{ left: x, top: geo.H * STOP_Y[i] }} />)}
          </div>
        </>
      )}
      <div className="jr-stops">
        {items.map((e, i) => (
          <div key={e.n} data-stop={i} className={`jr-stop ${i % 2 ? "left" : "right"}${seen[i] ? " in" : ""}`}>
            <article className="jr-art">
              <div className={`jr-sticker bg-${e.color === "pink" && e.n === "04" ? "hotpink" : e.color}`}><JourneyArt i={i} /></div>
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
