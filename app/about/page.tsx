import fs from "fs";
import path from "path";
import { Btn, Tag, Cta } from "@/components/ui";
import Stagger from "@/components/Stagger";
import { Avatar, Burst4, StarPlus, Spark4, Ticks, Loop, Swoosh, Torn } from "@/components/art";
import { experience, toolkit, achievements, certifications, GITHUB, LINKEDIN, EMAIL } from "@/data/content";

export const metadata = { title: "About Divyani Papalkar — AI/ML & Flutter Developer" };

export default function About() {
  const hasHero = fs.existsSync(path.join(process.cwd(), "public/images/hero.png"));
  return (
    <>
      <section className="page-head"><div className="wrap hero-grid">
        <div>
          <Tag>ABOUT DIVYANI</Tag>
          <h1 className="h1">Made with intent.</h1>
          <p className="lede" style={{ marginBottom: 12 }}>I’m Divyani Papalkar, a second-year CS (AI & ML) student at PCCoE, Pune, building useful AI-powered products.</p>
          <p className="lede" style={{ marginBottom: 26 }}>I connect ML models, REST backends and Flutter apps across healthcare, agritech, climate and fintech.</p>
          <Btn href="/case-study">Explore my work</Btn>
          <div className="chip-row" style={{ display: "flex", gap: 10, marginTop: 24, flexWrap: "wrap" }}>
            <span className="chip">✳ MACHINE LEARNING</span><span className="chip lime">FLUTTER APPS</span><span className="chip">✦ FULL-STACK WEB</span>
          </div>
        </div>
        <div className="arch-wrap about-art">
          <div className="arch-bg" /><div className="arch-pink" />
          <Torn fill="#fff" cls="f-torn" style={{ position: "absolute", left: "-6%", top: "34%", zIndex: 1, opacity: 0.9 }} />
          <div className="arch-main">{hasHero ? <img className="slot" src="/images/hero.png" alt="Divyani Papalkar" /> : <Avatar />}</div>
          <Loop cls="f-loop" style={{ position: "absolute", left: "-8%", top: "38%", zIndex: 4 }} />
          <Ticks cls="f-ticks" style={{ position: "absolute", left: "42%", top: "-4%", zIndex: 3 }} />
          <Swoosh cls="f-swoosh" style={{ position: "absolute", right: "-14%", bottom: "8%", width: "75%", zIndex: 4 }} />
          <Burst4 cls="f-a" size={82} fill="var(--lime)" style={{ position: "absolute", left: "-3%", top: "4%" }} />
          <StarPlus cls="f-c" size={74} style={{ position: "absolute", right: "-4%", top: "28%" }} />
          <Spark4 cls="f-d" size={42} fill="var(--lime)" style={{ position: "absolute", right: "2%", bottom: "28%" }} />
          <div className="nameplate"><div>Divyani Papalkar</div><span>AI/ML · FLUTTER ↗</span></div>
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
      <Stagger className="tlist">
        {experience.map((e) => (
          <div className="titem" key={e.n}><span className="n">{e.n}</span><span className="w">{e.when}</span><div><h3>{e.title}</h3><p>{e.text}</p></div></div>
        ))}
      </Stagger></div></section>

      <section className="sec"><div className="wrap">
        <h2 className="h2">Wins & <span className="hl">milestones.</span></h2>
        <p className="team-note">The competition wins were all team efforts.</p>
        <Stagger className="tlist">
          {achievements.map((a, i) => (
            <div className="titem" key={a.title}><span className="n">{String(i + 1).padStart(2, "0")}</span><span className="w" /><div><h3>{a.title}</h3><p>{a.text}</p></div></div>
          ))}
        </Stagger>
      </div></section>

      <section className="sec"><div className="wrap">
        <h2 className="h2">Tools of <span className="hl blue">the trade.</span></h2>
        <p className="lede" style={{ marginTop: 14, maxWidth: 560 }}>Python · C++ · JavaScript · TypeScript · Dart · HTML · CSS. DSA and OOP guide how I build.</p>
        <Stagger className="tk">{toolkit.map(([t, d]) => (<div className="pr" key={t}><h3 style={{ marginTop: 0 }}>{t}</h3><p>{d}</p></div>))}</Stagger>
      </div></section>

      <section className="sec"><div className="wrap">
        <h2 className="h2">Learning & <span className="hl">certifications.</span></h2>
        <Stagger className="cert">{certifications.map(([t, s]) => (<div key={t}><strong>{t}</strong><small>{s}</small></div>))}</Stagger>
      </div></section>

      <Cta />
    </>
  );
}
