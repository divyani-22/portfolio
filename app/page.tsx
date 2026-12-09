import Link from "next/link";
import AboutDesignStudio from "@/components/AboutDesignStudio";
import { Btn, Tag, Reveal, Slot, RoleChip, MergeWords, FolderStack, Faq, Cta, Burst, Spark } from "@/components/ui";
import { roles, expertise, process } from "@/data/content";

const Ill = ({ k }: { k: string }) => (
  <svg viewBox="0 0 140 110" fill="none" stroke="#0f0f0f" strokeWidth="3" strokeLinejoin="round">
    {k === "DISCOVER" && <><rect x="14" y="14" width="46" height="40" fill="#fffbf5" /><rect x="70" y="30" width="46" height="40" fill="#ddf35b" /><rect x="34" y="58" width="46" height="40" fill="#ffc9e2" /></>}
    {k === "DEVELOP" && <><rect x="20" y="16" width="100" height="78" rx="8" fill="#fffbf5" /><path d="M48 44l-14 12 14 12M92 44l14 12-14 12M76 38l-12 36" /></>}
    {k === "VALIDATE" && <><circle cx="70" cy="55" r="38" fill="#fffbf5" /><path d="M50 56l14 14 28-30" strokeWidth="6" /></>}
    {k === "DELIVER" && <><path d="M70 12c22 14 28 40 14 70H56C42 52 48 26 70 12z" fill="#fffbf5" /><circle cx="70" cy="44" r="9" fill="#ff4d9d" /></>}
  </svg>
);

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="tag"><span className="dot" />OPEN TO OPPORTUNITIES</span>
            <h1 className="h1">Hey,<br />I’m Divyani.</h1>
            <RoleChip roles={roles} />
            <div className="kicker">CODE THAT SOLVES REAL PROBLEMS.</div>
            <p className="lede" style={{ marginBottom: 26 }}>I build end-to-end AI products, from ML models and REST backends to cross-platform apps that solve real problems.</p>
            <Btn href="/case-study">Explore my work</Btn>
          </div>
          <div className="arch-wrap">
            <div className="arch-bg" />
            <div className="arch-pink" />
            <div className="arch-main"><Slot label="YOUR PHOTO HERE" big="D" bg="var(--orange)" /></div>
            <Burst size={78} fill="var(--lime)" style={{ position: "absolute", left: "-2%", top: "6%", zIndex: 3 }} />
            <Burst size={52} fill="#7ed957" style={{ position: "absolute", right: "2%", top: "26%", zIndex: 3 }} />
            <Spark size={60} style={{ position: "absolute", right: "-1%", bottom: "26%", zIndex: 3 }} />
            <div className="nameplate"><div>Divyani Papalkar</div><span>AI/ML · FLUTTER ↗</span></div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="sec">
        <div className="wrap">
          <Reveal>
            <Tag>ABOUT ME</Tag>
            <h2 className="h2" style={{ marginTop: 22 }}>A little curiosity. A lot of <span className="hl">personality.</span></h2>
            <div className="scrollcue mono"><span>Scroll to see ideas come to life</span></div>
          </Reveal>
          <AboutDesignStudio />
          <div className="center" style={{ marginTop: 34 }}><Btn href="/about">More about me</Btn></div>
        </div>
      </section>

      <MergeWords />

      {/* SELECTED WORK */}
      <section className="work">
        <div className="wrap">
          <div className="meta"><span>PROJECT ARCHIVE / INDEX</span><span>DIVYANI PAPALKAR / PROJECTS</span><em>2026</em></div>
          <div className="watermark">WORK</div>
          <Tag>SELECTED WORK</Tag>
          <h2 className="h2">Code that makes <span className="hl">a difference.</span></h2>
          <FolderStack />
          <div className="center"><Btn href="/case-study" onDark>View all projects</Btn></div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="sec">
        <div className="wrap">
          <div className="exp-head">
            <div>
              <Tag>EXPERTISE</Tag>
              <h2 className="h2" style={{ marginTop: 22 }}>Ideas into <span className="hl pink">working apps.</span></h2>
            </div>
            <p>ML: Scikit-Learn, TF-IDF, Logistic Regression, MediaPipe and Gemini. I connect models, APIs and cross-platform apps.</p>
          </div>
          <div className="exp-list">
            {expertise.map((e) => (
              <Reveal key={e.n}>
                <div className="exp-row">
                  <div className={`exp-card bg-${e.color === "pink" && e.n === "04" ? "hotpink" : e.color}`}>
                    <Slot label={e.title} big={e.n} bg="transparent" />
                  </div>
                  <div className="exp-body">
                    <span className="numpill"><b>{e.n}</b>{e.step}</span>
                    <h3>{e.title}</h3>
                    <div className="bubble">{e.text}</div>
                    <div className="mono-bar">{e.tags}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="center" style={{ marginTop: 50 }}><Btn href="/contact">Let's work together</Btn></div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sec">
        <div className="wrap">
          <Tag>BUILD PROCESS</Tag>
          <h2 className="h2" style={{ margin: "22px 0 14px" }}>Good work starts with a <span className="hl pink">plan.</span></h2>
          <p className="lede" style={{ maxWidth: 520 }}>From understanding the problem to shipping the details, here’s how I turn an idea into something useful.</p>
          <div className="proc-bar"><span>✳ BUILD WORKFLOW</span><span className="p">FROM IDEA TO LAUNCH</span><span className="mono">01—04</span></div>
          <div className="proc">
            {process.map((s) => (
              <div key={s.n} className={`pcard bg-${s.color}${s.color === "purple" ? " purple" : ""}`}>
                <div className="lbl">{s.n} / {s.step}</div>
                <div className="ill"><Ill k={s.step} /></div>
                <span className="cb">{s.chip}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="tg">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
          <p className="note mono">Try the illustrations — each stage has a small interaction</p>
        </div>
      </section>

      <Faq />
      <Cta />
    </>
  );
}
