import fs from "fs";
import path from "path";
import Link from "next/link";
import Stagger from "@/components/Stagger";
import Journey from "@/components/Journey";
import AboutBand from "@/components/AboutBand";
import { Avatar, Burst4, StarPlus, Spark4, Ticks, Loop, Swoosh, Torn } from "@/components/art";
import AboutDesignStudio from "@/components/AboutDesignStudio";
import { Btn, Tag, Reveal, RoleChip, MergeWords, FolderStack, Cta } from "@/components/ui";
import { roles, expertise, wins, RESUME } from "@/data/content";

export default function Home() {
  const hasHero = fs.existsSync(path.join(process.cwd(), "public/images/hero.png"));
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="tag"><span className="dot" />OPEN TO AI/ML INTERNSHIPS</span>
            <h1 className="h1">Hey,<br />I’m Divyani.</h1>
            <RoleChip roles={roles} />
            <div className="kicker">CODE THAT SOLVES REAL PROBLEMS.</div>
            <p className="lede" style={{ marginBottom: 26 }}>I build end-to-end AI products, from ML models and REST backends to cross-platform apps that solve real problems.</p>
            <div className="cta-btns"><Btn href="/case-study">Explore my work</Btn><Btn href={RESUME} newTab dark>Resume</Btn></div>
          </div>
          <div className="arch-wrap">
            <div className="arch-bg" />
            <div className="arch-pink" />
            <Torn fill="#fff" cls="f-torn" style={{ position: "absolute", left: "-6%", top: "34%", zIndex: 1, opacity: 0.9 }} />
            <div className="arch-main">{hasHero ? <img className="slot" src="/images/hero.png" alt="Divyani Papalkar" /> : <Avatar />}</div>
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
        </div>
      </section>

      {/* WINS */}
      <section className="sec" id="wins">
        <div className="wrap">
          <Tag>WINS</Tag>
          <h2 className="h2" style={{ marginTop: 22 }}>Built it. <span className="hl pink">Won with it.</span></h2>
          <p className="team-note">Every win here was a team effort.</p>
          <Stagger className="wins">
            {wins.map((w) => (
              <article className={`win-card w-${w.color}`} key={w.name}>
                <span className="win-place">{w.place}</span>
                <h3>{w.name}</h3>
                <small>{w.where}</small>
                <p>{w.text}</p>
                {w.href && <Link className="tlink" href={w.href}>See the project<b>↗</b></Link>}
                {w.demo && <a className="tlink" href={w.demo} target="_blank" rel="noreferrer">CryptPilot demo<b>↗</b></a>}
              </article>
            ))}
          </Stagger>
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
          <FolderStack limit={6} />
          <div className="center"><Btn href="/case-study" onDark>View all projects</Btn></div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="sec">
        <div className="wrap">
          <div className="exp-head">
            <div>
              <Tag>MY JOURNEY</Tag>
              <h2 className="h2" style={{ marginTop: 22 }}>How I got <span className="hl pink">here so far.</span></h2>
            </div>
            <p>From first-year student to open-source contributor and campus community roles — each step added a new way to build and ship.</p>
          </div>
          <Journey items={expertise} />
          <div className="center" style={{ marginTop: 50 }}><Btn href="#contact">Let's work together</Btn></div>
        </div>
      </section>

      <section className="sec"><div className="wrap"><AboutBand /></div></section>

      <Cta />
    </>
  );
}
