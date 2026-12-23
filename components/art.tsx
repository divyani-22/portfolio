import * as React from "react";

const INK = "#0f0f0f";
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------- stickers ---------- */
export const Burst4 = ({ size = 80, fill = "var(--lime)", style, cls }: { size?: number; fill?: string; style?: React.CSSProperties; cls?: string }) => (
  <svg className={cls} width={size} height={size} viewBox="0 0 100 100" style={style} aria-hidden>
    <path d="M50 3l9 22 21-12-3 24 24 3-14 21 14 20-24 4 3 24-21-12-9 22-9-22-21 12 3-24-24-4 14-20-14-21 24-3-3-24 21 12z" fill={fill} {...S} />
    <path d="M50 28c2 14 8 20 22 22-14 2-20 8-22 22-2-14-8-20-22-22 14-2 20-8 22-22z" fill={INK} />
  </svg>
);
export const StarPlus = ({ size = 70, fill = "var(--pink)", style, cls }: { size?: number; fill?: string; style?: React.CSSProperties; cls?: string }) => (
  <svg className={cls} width={size} height={size} viewBox="0 0 100 100" style={style} aria-hidden>
    <path d="M50 4l10 28 29-8-18 25 18 25-29-8-10 28-10-28-29 8 18-25-18-25 29 8z" fill={fill} {...S} />
    <circle cx="50" cy="50" r="13" fill={INK} /><path d="M50 43v14M43 50h14" stroke="#fff" strokeWidth="3" />
  </svg>
);
export const Spark4 = ({ size = 40, fill = "none", style, cls }: { size?: number; fill?: string; style?: React.CSSProperties; cls?: string }) => (
  <svg className={cls} width={size} height={size} viewBox="0 0 100 100" style={style} aria-hidden>
    <path d="M50 6c3 28 16 41 44 44-28 3-41 16-44 44-3-28-16-41-44-44 28-3 41-16 44-44z" fill={fill} {...S} />
  </svg>
);
export const Ticks = ({ style, cls }: { style?: React.CSSProperties; cls?: string }) => (
  <svg className={cls} width="60" height="50" viewBox="0 0 60 50" style={style} aria-hidden>
    <path d="M10 44L22 14M26 46L40 8M44 44L54 22" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
  </svg>
);
export const Loop = ({ style, cls }: { style?: React.CSSProperties; cls?: string }) => (
  <svg className={cls} width="120" height="110" viewBox="0 0 120 110" style={style} aria-hidden>
    <path d="M10 70c20-50 90-60 100-20 8 34-60 48-80 20C14 48 50 10 92 22" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);
export const Swoosh = ({ style, cls }: { style?: React.CSSProperties; cls?: string }) => (
  <svg className={cls} width="420" height="150" viewBox="0 0 420 150" style={style} aria-hidden>
    <path d="M10 70C80 140 300 150 405 40" stroke={INK} strokeWidth="26" fill="none" strokeLinecap="round" />
    <path d="M10 70C80 140 300 150 405 40" stroke="var(--lime)" strokeWidth="18" fill="none" strokeLinecap="round" />
  </svg>
);
export const Torn = ({ fill, style, cls }: { fill: string; style?: React.CSSProperties; cls?: string }) => (
  <svg className={cls} width="150" height="150" viewBox="0 0 150 150" style={style} aria-hidden>
    <path d="M12 30l38-14 26 10 36-12 28 24-8 34 14 28-30 28-40-8-34 14-22-26 6-34z" fill={fill} />
  </svg>
);

/* ---------- hero avatar (used until a real photo is dropped in /public/images/hero.jpg) ---------- */
export function Avatar() {
  return (
    <svg viewBox="0 0 300 380" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" aria-label="Illustrated portrait of Divyani">
      <rect width="300" height="380" fill="var(--orange)" />
      <circle cx="150" cy="120" r="150" fill="#ffb83d" opacity="0.5" />
      {/* hair back */}
      <path d="M62 150c-10-70 30-118 90-118s100 46 86 120c-4 40 6 66 18 90H44c14-28 24-52 18-92z" fill="#2a1a14" {...S} />
      {/* body */}
      <path d="M20 380c4-70 48-104 130-104s126 34 130 104z" fill="var(--pink)" {...S} />
      <path d="M118 276l32 40 32-40" fill="#f7c9a8" {...S} />
      <path d="M96 380l24-92M204 380l-24-92" stroke={INK} strokeWidth="3" fill="none" />
      {/* neck + face */}
      <rect x="126" y="226" width="48" height="56" rx="18" fill="#f2b997" {...S} />
      <ellipse cx="150" cy="168" rx="58" ry="68" fill="#f7c9a8" {...S} />
      {/* fringe */}
      <path d="M92 150c8-46 40-62 70-60 28 2 48 22 52 56-22-20-44-26-70-24-22 2-40 10-52 28z" fill="#2a1a14" {...S} />
      {/* face */}
      <circle cx="128" cy="172" r="5" fill={INK} /><circle cx="172" cy="172" r="5" fill={INK} />
      <path d="M130 206c10 12 30 12 40 0" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="112" cy="192" r="8" fill="var(--pink)" opacity="0.5" /><circle cx="188" cy="192" r="8" fill="var(--pink)" opacity="0.5" />
      {/* laptop glow */}
      <rect x="86" y="320" width="128" height="60" rx="8" fill="var(--blue)" {...S} />
      <path d="M104 344h40M104 358h70" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- project artwork (7 hand-built compositions) ---------- */
const Win = ({ x, y, w, h, fill = "#fffbf5", children }: any) => (
  <g>
    <rect x={x + 5} y={y + 5} width={w} height={h} rx="14" fill={INK} />
    <rect x={x} y={y} width={w} height={h} rx="14" fill={fill} {...S} />
    {children}
  </g>
);
const Dots = ({ x, y }: { x: number; y: number }) => (
  <g><circle cx={x} cy={y} r="4" fill="var(--pink)" /><circle cx={x + 14} cy={y} r="4" fill="var(--lime)" /><circle cx={x + 28} cy={y} r="4" fill="var(--blue)" /></g>
);
const Phone = ({ x, y, rot = 0, fill = "#fffbf5", children }: any) => (
  <g transform={`rotate(${rot} ${x + 60} ${y + 110})`}>
    <rect x={x + 5} y={y + 5} width="120" height="220" rx="22" fill={INK} />
    <rect x={x} y={y} width="120" height="220" rx="22" fill={fill} {...S} />
    <rect x={x + 40} y={y + 8} width="40" height="8" rx="4" fill={INK} />
    {children}
  </g>
);

const arts: Record<number, (c: { a: string; b: string }) => React.ReactNode> = {
  0: ({ a, b }) => ( // PulseForge: dashboard + vitals
    <>
      <Win x={30} y={40} w={260} h={190}>
        <Dots x={46} y={58} />
        <path d="M46 150h30l10-36 18 70 14-50 12 16h30l12-30 14 50 12-24h44" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x={46} y={80} width={70} height={32} rx={8} fill={a} {...S} /><rect x={126} y={80} width={70} height={32} rx={8} fill={b} {...S} /><rect x={206} y={80} width={68} height={32} rx={8} fill="var(--soft)" {...S} />
        <rect x={46} y={196} width={228} height={14} rx={7} fill="var(--soft)" {...S} /><rect x={46} y={196} width={140} height={14} rx={7} fill="var(--pink)" {...S} />
      </Win>
      <Phone x={270} y={70} rot={8}><circle cx={330} cy={150} r={34} fill={a} {...S} /><path d="M314 150l10 12 22-26" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" /><rect x={290} y={206} width={80} height={10} rx={5} fill={b} {...S} /></Phone>
    </>
  ),
  1: ({ a, b }) => ( // GreenYuva: phone with ring + leaf
    <>
      <Phone x={140} y={34} rot={-6}>
        <circle cx={200} cy={110} r={44} fill="none" stroke={INK} strokeWidth="3" />
        <circle cx={200} cy={110} r={44} fill="none" stroke="#7ed957" strokeWidth="16" strokeDasharray="190 300" transform="rotate(-90 200 110)" />
        <path d="M184 120c0-24 16-34 34-34 0 22-10 34-34 34z" fill="#fff" {...S} />
        <rect x={158} y={176} width={84} height={14} rx={7} fill={a} {...S} /><rect x={158} y={198} width={60} height={14} rx={7} fill={b} {...S} />
      </Phone>
      <Win x={24} y={150} w={110} h={70} fill={b}><path d="M40 196l20-24 18 18 14-12 18 18" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" /></Win>
      <Win x={290} y={60} w={90} h={70} fill={a}><text x="306" y="104" fontFamily="Inter" fontWeight="900" fontSize="28" fill={INK}>AQI</text></Win>
    </>
  ),
  2: ({ a, b }) => ( // Vocalyze: chat + waveform
    <>
      <Win x={30} y={44} w={240} h={170}>
        <Dots x={46} y={62} />
        <rect x={46} y={84} width={130} height={30} rx={15} fill={a} {...S} />
        <rect x={110} y={124} width={140} height={30} rx={15} fill={b} {...S} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => <rect key={i} x={50 + i * 18} y={190 - [10, 22, 14, 30, 18, 34, 12, 26, 16, 20, 8][i] / 2 - 8} width={8} height={[10, 22, 14, 30, 18, 34, 12, 26, 16, 20, 8][i]} rx={4} fill={INK} />)}
      </Win>
      <g transform="translate(290 100)"><path d="M50 0l50 18v50c0 36-26 60-50 72-24-12-50-36-50-72V18z" fill="var(--lime)" {...S} /><path d="M32 72l14 14 26-30" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" /></g>
    </>
  ),
  3: ({ a, b }) => ( // CryptPilot: wallet + graph
    <>
      <Win x={24} y={50} w={220} h={150} fill={a}>
        <rect x={24} y={86} width={220} height={26} fill={INK} /><rect x={44} y={130} width={90} height={14} rx={7} fill="#fffbf5" {...S} /><rect x={44} y={154} width={60} height={14} rx={7} fill="#fffbf5" {...S} />
        <circle cx={214} cy={148} r={22} fill={b} {...S} />
      </Win>
      <g stroke={INK} strokeWidth="3">
        <line x1="290" y1="70" x2="340" y2="130" /><line x1="340" y1="130" x2="300" y2="190" /><line x1="340" y1="130" x2="380" y2="180" /><line x1="290" y1="70" x2="260" y2="210" />
        <circle cx="290" cy="70" r="16" fill="var(--soft)" /><circle cx="340" cy="130" r="20" fill="var(--pink)" /><circle cx="300" cy="190" r="14" fill={b} /><circle cx="380" cy="180" r="14" fill="var(--lime)" /><circle cx="260" cy="210" r="12" fill="#fffbf5" />
      </g>
    </>
  ),
  4: ({ a, b }) => ( // Kisan Sathi: leaf scan
    <>
      <Phone x={40} y={34} rot={-4}>
        <rect x={60} y={80} width={80} height={80} rx={10} fill="none" stroke={INK} strokeWidth="3" strokeDasharray="10 8" />
        <path d="M76 140c0-34 22-48 52-48 0 30-14 48-52 48z" fill="#7ed957" {...S} /><path d="M76 140l40-34" stroke={INK} strokeWidth="3" />
        <rect x={56} y={182} width={88} height={14} rx={7} fill={a} {...S} />
      </Phone>
      <Win x={210} y={60} w={170} h={150} fill={b}>
        <text x="226" y="104" fontFamily="Inter" fontWeight="900" fontSize="30" fill={INK}>95.7%</text>
        <rect x={226} y={120} width={138} height={12} rx={6} fill="#fffbf5" {...S} /><rect x={226} y={120} width={120} height={12} rx={6} fill={a} {...S} />
        <path d="M226 190l24-20 22 12 26-30 28 8 38-24" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
      </Win>
    </>
  ),
  5: ({ a, b }) => ( // MatruSetu: calendar timeline
    <>
      <Win x={30} y={44} w={250} h={176}>
        <Dots x={46} y={62} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={46 + i * 33} y={86} width={26} height={26} rx={7} fill={i === 3 ? a : i === 5 ? b : "#fff"} {...S} />)}
        {[0, 1, 2].map((i) => <g key={i}><circle cx={58} cy={140 + i * 26} r={7} fill={[a, b, "var(--soft)"][i]} {...S} /><rect x={76} y={133 + i * 26} width={[150, 120, 170][i]} height={14} rx={7} fill="#fffbf5" {...S} /></g>)}
      </Win>
      <path d="M340 130c-20-30-70-10-48 26l48 50 48-50c22-36-28-56-48-26z" fill="var(--pink)" {...S} />
    </>
  ),
  6: ({ a, b }) => ( // Samarth: document + languages
    <>
      <Win x={50} y={36} w={190} h={190}>
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x={70} y={64 + i * 38} width={26} height={26} rx={7} fill={i === 3 ? "#fff" : a} {...S} />{i < 3 && <path d={`M76 ${77 + i * 38}l6 6 10-12`} stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />}<rect x={108} y={69 + i * 38} width={[100, 80, 110, 60][i]} height={14} rx={7} fill="var(--soft)" {...S} /></g>)}
      </Win>
      {[["EN", 0], ["हि", 1], ["অ", 2]].map(([t, i]: any) => <g key={i} transform={`translate(${280 + i * 12} ${56 + i * 58}) rotate(${[-6, 4, -3][i]})`}><rect width="84" height="46" rx="12" fill={[b, a, "var(--lime)"][i]} {...S} /><text x="42" y="32" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="24" fill={INK}>{t}</text></g>)}
    </>
  ),
};

const palette = [
  { bg: "var(--soft)", a: "var(--lime)", b: "var(--blue)" },
  { bg: "var(--blue)", a: "var(--lime)", b: "var(--soft)" },
  { bg: "var(--lime)", a: "var(--blue)", b: "var(--soft)" },
  { bg: "var(--soft)", a: "var(--blue)", b: "var(--lime)" },
  { bg: "var(--blue)", a: "var(--lime)", b: "var(--soft)" },
  { bg: "var(--lime)", a: "var(--soft)", b: "var(--blue)" },
  { bg: "var(--soft)", a: "var(--blue)", b: "var(--lime)" },
];

/* real screenshots, framed in a browser window or a phone */
export const shots: Record<string, { kind: "desktop" | "phone"; a: string; b?: string }> = {
  pulseforge:    { kind: "desktop", a: "/images/projects/pulseforge-1.webp",   b: "/images/projects/pulseforge-2.webp" },
  greenyuva:     { kind: "phone",   a: "/images/projects/greenyuva-1.webp",    b: "/images/projects/greenyuva-2.webp" },
  vocalyze:      { kind: "desktop", a: "/images/projects/vocalyze-home.webp",     b: "/images/projects/vocalyze-2.webp" },
  "kisan-sathi": { kind: "desktop", a: "/images/projects/kisan-sathi-1.webp",  b: "/images/projects/kisan-sathi-2.webp" },
  matrusetu:     { kind: "desktop", a: "/images/projects/matrusetu-1.webp" },
  samarth:       { kind: "desktop", a: "/images/projects/samarth-1.webp",      b: "/images/projects/samarth-2.webp" },
};
export function ShotMock({ slug, title, bg }: { slug: string; title: string; bg: string }) {
  const s = shots[slug];
  if (!s) return null;
  const Win = ({ src, cls }: { src: string; cls: string }) => (
    <figure className={`win ${cls}`}>
      <span className="bar"><i /><i /><i /></span>
      <img src={src} alt={`${title} screenshot`} loading="lazy" />
    </figure>
  );
  const Fone = ({ src, cls }: { src: string; cls: string }) => (
    <figure className={`fone ${cls}`}><span className="notch" /><img src={src} alt={`${title} screen`} loading="lazy" /></figure>
  );
  return (
    <div className="mock shots" style={{ background: bg }}>
      {s.kind === "desktop" ? (
        <>{s.b && <Win src={s.b} cls="back" />}<Win src={s.a} cls="front" /></>
      ) : (
        <>{s.b && <Fone src={s.b} cls="back" />}<Fone src={s.a} cls="front" /></>
      )}
    </div>
  );
}

export function ProjectMock({ i, slug, title }: { i: number; slug?: string; title?: string }) {
  const p0 = palette[i % 7];
  if (slug && shots[slug]) return <ShotMock slug={slug} title={title || ""} bg={p0.bg} />;
  return <ProjectDrawn i={i} />;
}

function ProjectDrawn({ i }: { i: number }) {
  const p = palette[i % 7];
  return (
    <div className="mock" style={{ background: p.bg }}>
      <svg viewBox="0 0 420 270" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden>
        <g className="mock-in">{arts[i % 7]({ a: p.a, b: p.b })}</g>
      </svg>
      <Spark4 size={34} fill="var(--pink)" cls="mock-spark" style={{ position: "absolute", left: 22, bottom: 22 }} />
    </div>
  );
}

/* ---------- expertise illustrations ---------- */
export function ExpertiseArt({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 220 150" width="100%" height="100%" aria-hidden>
      {i === 0 && (<g>
        <path d="M24 120L200 30" stroke={INK} strokeWidth="4" strokeDasharray="8 8" />
        {[[40, 104], [62, 92], [84, 96], [104, 70], [128, 74], [150, 52], [176, 40], [60, 112], [120, 88], [160, 66]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={7} fill={k % 2 ? "var(--pink)" : "#fffbf5"} {...S} />)}
      </g>)}
      {i === 1 && (<g>
        <rect x="70" y="10" width="80" height="130" rx="16" fill="#fffbf5" {...S} />
        <rect x="82" y="30" width="56" height="22" rx="6" fill="var(--lime)" {...S} /><rect x="82" y="60" width="56" height="12" rx="6" fill="var(--soft)" {...S} /><rect x="82" y="80" width="38" height="12" rx="6" fill="var(--blue)" {...S} />
        <circle cx="110" cy="112" r="10" fill="var(--pink)" {...S} />
      </g>)}
      {i === 2 && (<g>
        <rect x="26" y="24" width="120" height="44" rx="18" fill="#fffbf5" {...S} /><rect x="74" y="80" width="120" height="44" rx="18" fill="var(--lime)" {...S} />
        <path d="M170 18l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" fill="var(--pink)" {...S} />
      </g>)}
      {i === 3 && (<g>
        <rect x="20" y="16" width="180" height="120" rx="12" fill="#fffbf5" {...S} /><path d="M20 44h180" stroke={INK} strokeWidth="3" />
        <circle cx="36" cy="30" r="4" fill="var(--pink)" /><circle cx="50" cy="30" r="4" fill="var(--lime)" />
        <rect x="34" y="58" width="70" height="60" rx="8" fill="var(--blue)" {...S} /><rect x="114" y="58" width="72" height="24" rx="8" fill="var(--soft)" {...S} /><rect x="114" y="92" width="72" height="26" rx="8" fill="var(--lime)" {...S} />
      </g>)}
    </svg>
  );
}

/* ---------- roadmap stop illustrations ---------- */
export function JourneyArt({ i }: { i: number }) {
  const C = "#fffbf5";
  return (
    <svg viewBox="0 0 220 150" width="100%" height="100%" fill="none" {...S} aria-hidden>
      {i === 0 && (/* college building */ <g>
        <path d="M22 54L110 16l88 38" fill={C} /><path d="M22 54h176" />
        <rect x="34" y="54" width="152" height="74" fill={C} />
        <rect x="96" y="92" width="28" height="36" fill="var(--pink)" />
        {[46, 70, 136, 160].map((x) => <rect key={x} x={x} y="68" width="16" height="22" rx="8" fill="var(--blue)" />)}
        {[46, 70, 136, 160].map((x) => <path key={x} d={`M${x + 8} 96v26`} />)}
        <rect x="18" y="128" width="184" height="12" rx="4" fill="var(--lime)" />
        <path d="M110 16V4" /><path d="M110 6h20l-6 7 6 7h-20z" fill="var(--pink)" />
      </g>)}
      {i === 1 && (/* open-source: fork + merged PR */ <g>
        <path d="M60 32v34c0 16 14 18 30 18h22" /><path d="M150 32v30" />
        <circle cx="60" cy="24" r="12" fill="var(--lime)" /><circle cx="150" cy="24" r="12" fill={C} />
        <circle cx="150" cy="84" r="14" fill="var(--pink)" />
        <path d="M143 84l5 6 10-12" stroke="#0f0f0f" strokeWidth="4" />
        <rect x="34" y="106" width="152" height="32" rx="10" fill={C} />
        <path d="M48 122h22M80 122h40" />
        <rect x="128" y="112" width="48" height="20" rx="8" fill="var(--lime)" />
        <text x="152" y="127" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="12" fill="#0f0f0f" stroke="none">PR</text>
      </g>)}
      {i === 2 && (/* event management */ <g>
        <path d="M30 20h160l-12 20 12 20H30z" fill="var(--pink)" />
        <path d="M46 34h92M46 46h58" stroke="#0f0f0f" strokeWidth="4" />
        <path d="M30 20v110" />
        <rect x="104" y="74" width="86" height="56" rx="10" fill={C} />
        <path d="M104 92h86M124 68v14M170 68v14" />
        {[0, 1, 2].map((k) => <rect key={k} x={116 + k * 24} y={102} width="16" height="14" rx="4" fill={["var(--lime)", "var(--blue)", "var(--pink)"][k]} />)}
        <circle cx="62" cy="96" r="13" fill="var(--lime)" /><path d="M44 130c2-14 8-20 18-20s16 6 18 20" fill="var(--lime)" />
      </g>)}
      {i === 3 && (/* campus dev community */ <g>
        <rect x="26" y="18" width="168" height="84" rx="12" fill={C} />
        <path d="M26 40h168" /><circle cx="42" cy="29" r="4" fill="var(--pink)" stroke="none" /><circle cx="56" cy="29" r="4" fill="var(--lime)" stroke="none" />
        <path d="M88 56l-16 16 16 16M132 56l16 16-16 16M112 52l-14 40" strokeWidth="5" />
        <path d="M26 112h168" strokeWidth="0" />
        {[58, 110, 162].map((x, k) => <g key={x}><circle cx={x} cy="118" r="11" fill={["var(--lime)", "var(--pink)", "var(--blue)"][k]} /><path d={`M${x - 16} 142c1-11 7-16 16-16s15 5 16 16`} fill={["var(--lime)", "var(--pink)", "var(--blue)"][k]} /></g>)}
      </g>)}
    </svg>
  );
}
