import fs from "fs";
import path from "path";
import Process from "@/components/Process";
import { Avatar, Burst4, StarPlus, Spark4, Ticks, Loop, Swoosh, Torn, ExpertiseArt } from "@/components/art";
import AboutDesignStudio from "@/components/AboutDesignStudio";
import { Btn, Tag, Reveal, RoleChip, MergeWords, FolderStack, Faq, Cta } from "@/components/ui";
import { roles, expertise, process as steps } from "@/data/content";

export default function Home() {
  const hasHero = fs.existsSync(path.join(process.cwd(), "public/images/hero.jpg"));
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
            <Torn fill="#fff" cls="f-torn" style={{ position: "absolute", left: "-6%", top: "34%", zIndex: 1, opacity: 0.9 }} />
            <div className="arch-main">{hasHero ? <img className="slot" src="/images/hero.jpg" alt="Divyani Papalkar" /> : <Avatar />}</div>
            <Loop cls="f-loop" style={{ position: "absolute", left: "-8%", top: "38%", zIndex: 4 }} />
            <Ticks cls="f-ticks" style={{ position: "absolute", left: "42%", top: "-4%", zIndex: 3 }} />
            <Swoosh cls="f-swoosh" style={{ position: "absolute", right: "-14%", bottom: "8%", width: "75%", zIndex: 4 }} />
            <Burst4 cls="f-a" size={86} fill="var(--lime)" style={{ position: "absolute", left: "-3%", top: "4%", zIndex: 5 }} />
            <Burst4 cls="f-b" size={64} fill="#7ed957" style={{ position: "absolute", right: "-2%", top: "2%", zIndex: 5 }} />
            <StarPlus cls="f-c" size={78} style={{ position: "absolute", right: "-4%", top: "30%", zIndex: 5 }} />
            <Spark4 cls="f-d" size={44} fill="var(--lime)" style={{ position: "absolute", right: "2%", bottom: "30%", zIndex: 5 }} />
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
                    <ExpertiseArt i={Number(e.n) - 1} />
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
          <Process steps={steps as any} />
          <p className="note mono">Try the illustrations — each stage has a small interaction</p>
        </div>
      </section>

      <Faq />
      <Cta />
    </>
  );
}
