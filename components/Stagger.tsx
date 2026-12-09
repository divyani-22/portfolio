"use client";
import { ReactNode, useEffect, useRef } from "react";

/** Reveals each direct child as it scrolls in, one after another.
 *  Classes are added by JS, so without JS everything stays visible. */
export default function Stagger({ children, className, step = 80, tag = "div" }:
  { children: ReactNode; className?: string; step?: number; tag?: "div" | "section" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const kids = Array.from(el.children) as HTMLElement[];
    kids.forEach((k, i) => { k.classList.add("rv"); k.style.transitionDelay = `${(i % 6) * step}ms`; });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    kids.forEach((k) => io.observe(k));
    return () => io.disconnect();
  }, [step]);
  const Tag = tag as any;
  return <Tag ref={ref} className={className}>{children}</Tag>;
}
