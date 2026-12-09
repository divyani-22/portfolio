"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, ReactNode } from "react";
import { person, faqs, EMAIL, GITHUB, LINKEDIN, projects, nextSteps } from "@/data/content";
import { ProjectMock } from "./art";

/* ---------- small svgs ---------- */
export const Burst = ({ size = 70, fill = "var(--lime)", style }: { size?: number; fill?: string; style?: React.CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style} aria-hidden>
    <path d="M50 3l9 24 24-9-9 24 24 9-24 9 9 24-24-9-9 24-9-24-24 9 9-24-24-9 24-9-9-24 24 9z" fill={fill} stroke="#0f0f0f" strokeWidth="3" strokeLinejoin="round" />
  </svg>
);
export const Spark = ({ size = 46, fill = "var(--pink)", style }: { size?: number; fill?: string; style?: React.CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style} aria-hidden>
    <path d="M50 4c4 30 16 42 46 46-30 4-42 16-46 46-4-30-16-42-46-46 30-4 42-16 46-46z" fill={fill} stroke="#0f0f0f" strokeWidth="3" strokeLinejoin="round" />
  </svg>
);
const I = {
  home: <path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6z" /></>,
  work: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V4h6v3" /></>,
  play: <path d="M6 4l14 8-14 8z" />,
};
const NavIcon = ({ k }: { k: keyof typeof I }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">{I[k]}</svg>
);

/* ---------- chrome ---------- */
export function Header() {
  return (
    <div className="wrap hdr">
      <Link href="/" className="logo">{person.short}✳</Link>
      <div className="idcard">
        <div className="sq">▣</div>
        <div><strong>{person.name}</strong><small>AI/ML & FLUTTER · 2026</small></div>
      </div>
    </div>
  );
}

export function Dock() {
  const path = usePathname();
  const items: [string, string, keyof typeof I][] = [
    ["/", "Home", "home"], ["/about", "About", "user"], ["/case-study", "Work", "work"], ["/play-ground", "Playground", "play"],
  ];
  const on = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <nav className="dock" aria-label="Main">
      {items.map(([h, l, k]) => (
        <Link key={h} href={h} className={on(h) ? "on" : ""}><NavIcon k={k} />{l}</Link>
      ))}
      <Link href="/contact" className="say"><span className="lbl">Say hello</span><b><span>→</span></b></Link>
    </nav>
  );
}

export const Btn = ({ href, children, dark, onDark }: { href: string; children: ReactNode; dark?: boolean; onDark?: boolean }) => (
  <Link href={href} className={`btn${dark ? " inv" : ""}${onDark ? " onDark" : ""}`}>{children}<b>↗</b></Link>
);
export const Tag = ({ children, plain }: { children: ReactNode; plain?: boolean }) =>
  plain ? <span className="tag plain">{children}</span> : <span className="tag"><i>✳</i>{children}</span>;

/* ---------- scroll reveal ---------- */
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(26px)", transition: `all .7s ${delay}s cubic-bezier(.2,.7,.2,1)` }}>{children}</div>;
}

/* ---------- image slot (placeholder until real image supplied) ---------- */
export function Slot({ src, label, big, bg }: { src?: string; label: string; big?: string; bg?: string }) {
  if (src) return <img className="slot" src={src} alt={label} />;
  return (
    <div className="slot-ph" style={bg ? { background: bg } : undefined}>
      <div>{big && <b>{big}</b>}{label}</div>
    </div>
  );
}

/* ---------- hero rotating role ---------- */
export function RoleChip({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % roles.length), 2200);
    return () => clearInterval(t);
  }, [paused, roles.length]);
  return (
    <div className="rolebox" aria-live="polite">
      {roles[i]}
      <span className="tagE">EDIT TYPE</span>
      <button className="pause" onClick={() => setPaused(!paused)}>{paused ? "▶ Play roles" : "Ⅱ Pause roles"}</button>
    </div>
  );
}

/* ---------- counters ---------- */
export function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1400); setV(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, [to]);
  return <strong ref={ref as any}>{v.toFixed(decimals)}{suffix}</strong>;
}

/* ---------- "develop × engineer" merge on scroll ---------- */
export function MergeWords() {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(); const h = window.innerHeight;
      setK(Math.max(0, Math.min(1, 1 - (r.top + r.height / 2 - h * 0.35) / (h * 0.6))));
    };
    on(); window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="merge" ref={ref}>
      <div className="merge-top mono"><span>BUILD PROCESS</span><span>CONNECT</span></div>
      <div className="merge-words" style={{ ["--gap" as any]: `${60 - k * 50}px`, ["--xo" as any]: 1 - k }}>
        <span>develop</span><span className="x">×</span><span>engineer</span>
      </div>
      <p className="merge-sub">Practical AI. Useful code.</p>
      <div className="stages"><span>IDEATE</span><i /><span>CONNECT</span><i /><span>BUILD</span></div>
    </div>
  );
}

/* ---------- FAQ ---------- */
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec">
      <div className="wrap faq-grid">
        <div>
          <Tag>FAQ</Tag>
          <h2 className="h2" style={{ marginTop: 22 }}>Questions? <span className="hl">Good.</span></h2>
          <p className="sub">A few answers before we get started.</p>
          <div className="human">
            <div className="h"><i>☺</i>THE HUMAN SIDE</div>
            <h3>More on your mind?</h3>
            <p>Every good project starts with a conversation. Tell me what you’re thinking.</p>
            <Btn href="/contact" dark>Let's talk</Btn>
          </div>
        </div>
        <div className="panelwrap">
          <span className="paneltab">GOOD TO KNOW – 04 QUESTIONS</span>
          <div className="panel">
            {faqs.map((f, i) => (
              <div key={f.q} className={`qrow${open === i ? " open" : ""}`}>
                <button className="qhead" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <span className="qn">0{i + 1}</span><span className="q">{f.q}</span><span className="qcv">⌄</span>
                </button>
                {open === i && <div className="qa"><small>A / MY TAKE</small>{f.a}</div>}
              </div>
            ))}
            <div className="pcount">✳ OPEN FOR CURIOSITY &nbsp; 0{Math.max(open, 0) + 1} / 04</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- contact CTA ---------- */
export function Cta() {
  return (
    <section className="sec" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="cta">
          <div>
            <span className="tag"><i>✳</i>OPEN TO COLLABORATE</span>
            <h2 className="h2">Let’s make <span className="hl pink">it matter.</span></h2>
            <p className="l">Have a problem worth solving? Let’s build an AI product, useful app or open-source contribution together.</p>
            <Btn href="/contact" onDark>Start a project</Btn>
          </div>
          <div className="idea">
            <div className="t"><span>OPEN TO COLLABORATE</span><span>NO. 001</span></div>
            <div className="sun">☀</div>
            <h3>Your next big idea.</h3>
            <p>Share your problem, your idea and what you’d like to build.</p>
            <Btn href="/contact" dark>Tell me about it</Btn>
            <div className="f"><span>PUNE · OPEN TO COLLABORATE</span><span>✦</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- project folder stack (sticky) ---------- */
const tabColors = ["var(--soft)", "var(--blue)", "var(--lime)", "var(--soft)", "var(--blue)", "var(--lime)", "var(--soft)"];
export function ProjectArt({ i, title, src }: { i: number; title: string; src?: string }) {
  if (src) return <Slot src={src} label={title} />;
  return <ProjectMock i={i} />;
}
export function FolderStack({ limit }: { limit?: number }) {
  const list = projects.slice(0, limit ?? projects.length);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current; if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".fcard"));
    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;
      cards.forEach((c, i) => {
        const body = c.querySelector<HTMLElement>(".fslide"); if (!body) return;
        const next = cards[i + 1];
        let k = 0;
        if (next) {
          const t = next.getBoundingClientRect().top;
          const rest = 96 + (i + 1) * 12;
          k = Math.min(1, Math.max(0, 1 - (t - rest) / (vh * 0.75)));
        }
        body.style.transform = `scale(${1 - 0.05 * k}) translateY(${-10 * k}px)`;
        body.style.filter = `brightness(${1 - 0.22 * k})`;
      });
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    cards.forEach((c) => io.observe(c));
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="stack" ref={ref}>
      {list.map((p, i) => (
        <div className="fcard" key={p.slug} style={{ top: 96 + i * 12, zIndex: i + 1 }}>
          <div className="fslide">
            <span className="ftab" style={{ background: tabColors[i], marginLeft: `${(i % 3) * 18}%` }}><i>▣</i>PROJECT {p.n}</span>
            <div className="fbody" style={{ background: tabColors[i] }}>
              <div className="finfo">
                <div className="y">YEAR {p.year}</div>
                <div className="k">{p.kind}</div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <div className="chips">{p.chips.map((c, j) => <span key={c} className={`chip${j ? " lime" : ""}`}>{c}</span>)}</div>
                <div><Btn href={`/case-study/${p.slug}`} dark>View project</Btn></div>
              </div>
              <div className="fimg"><span className="art">✳ {p.title.toUpperCase()}</span><ProjectArt i={i} title={p.title} /></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export const Social = () => (
  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <a className="chip lime" href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
    <a className="chip" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a>
    <a className="chip" href={`mailto:${EMAIL}`}>Email ↗</a>
  </div>
);

export { nextSteps };
