import { Btn, Tag, Counter, Slot, Faq, Cta } from "@/components/ui";
import { experience, principles, toolkit, achievements, certifications, otherProjects, GITHUB, LINKEDIN, EMAIL } from "@/data/content";

export const metadata = { title: "About Divyani Papalkar — AI/ML & Flutter Developer" };

export default function About() {
  return (
    <>
      <section className="page-head"><div className="wrap hero-grid">
        <div>
          <Tag>ABOUT DIVYANI</Tag>
          <h1 className="h1">Made with intent.</h1>
          <p className="lede" style={{ marginBottom: 12 }}>I’m Divyani Papalkar, a second-year CS (AI & ML) student at PCCoE, Pune, building useful AI-powered products.</p>
          <p className="lede" style={{ marginBottom: 26 }}>I connect ML models, REST backends and Flutter apps across healthcare, agritech, climate and fintech.</p>
          <Btn href="/case-study">Explore my work</Btn>
          <div style={{ display: "flex", gap: 10, marginTop: 24, flexWrap: "wrap" }}>
            <span className="chip">✳ MACHINE LEARNING</span><span className="chip lime">FLUTTER APPS</span><span className="chip">✦ FULL-STACK WEB</span>
          </div>
        </div>
        <div className="arch-wrap">
          <div className="arch-bg" /><div className="arch-pink" />
          <div className="arch-main"><Slot label="YOUR PHOTO HERE" big="D" bg="var(--orange)" /></div>
          <div className="nameplate"><div>Divyani Papalkar</div><span>AI/ML · FLUTTER ↗</span></div>
        </div>
      </div></section>

      <section className="sec"><div className="wrap"><div className="dark">
        <Tag>ABOUT ME</Tag>
        <h2 className="h2" style={{ margin: "22px 0 16px" }}>A little more about me.</h2>
        <p className="lede" style={{ maxWidth: 640 }}>Second-year B.Tech Computer Science (AI & ML) student at Pimpri Chinchwad College of Engineering (PCCoE), Pune (2025–present), CGPA 8.10. I build end-to-end AI products across healthcare, agritech, climate and fintech.</p>
        <p className="mono" style={{ marginTop: 22, fontSize: 12 }}>✳ WHAT DRIVES ME — Solve real problems. Build things that work.</p>
        <div className="stats">
          <div className="stat"><Counter to={7} /><span>End-to-end AI projects</span></div>
          <div className="stat"><Counter to={4} /><span>Domains explored</span></div>
          <div className="stat"><Counter to={200} suffix="+" /><span>LeetCode problems solved</span></div>
          <div className="stat"><Counter to={8.1} decimals={2} /><span>CGPA at PCCoE</span></div>
        </div>
      </div>

      <div className="tlist">
        {experience.map((e) => (
          <div className="titem" key={e.n}><span className="n">{e.n}</span><span className="w">{e.when}</span><div><h3>{e.title}</h3><p>{e.text}</p></div></div>
        ))}
      </div></div></section>

      <section className="sec"><div className="wrap">
        <h2 className="h2">Wins & <span className="hl">milestones.</span></h2>
        <div className="tlist">
          {achievements.map((a, i) => (
            <div className="titem" key={a.title}><span className="n">{String(i + 1).padStart(2, "0")}</span><span className="w" /><div><h3>{a.title}</h3><p>{a.text}</p></div></div>
          ))}
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
        <h2 className="h2">What guides <span className="hl pink">my work.</span></h2>
        <div className="pgrid">{principles.map(([ic, t, d], i) => (
          <div className="pr" key={t}><span className="no">0{i + 1} {ic}</span><h3>{t}</h3><p>{d}</p></div>
        ))}</div>
      </div></section>

      <section className="sec"><div className="wrap">
        <h2 className="h2">Tools of <span className="hl blue">the trade.</span></h2>
        <p className="lede" style={{ marginTop: 14, maxWidth: 560 }}>Python · C++ · JavaScript · TypeScript · Dart · HTML · CSS. DSA and OOP guide how I build.</p>
        <div className="tk">{toolkit.map(([t, d]) => (<div className="pr" key={t}><h3 style={{ marginTop: 0 }}>{t}</h3><p>{d}</p></div>))}</div>
      </div></section>

      <section className="sec"><div className="wrap">
        <h2 className="h2">Learning & <span className="hl">certifications.</span></h2>
        <div className="cert">{certifications.map(([t, s]) => (<div key={t}><strong>{t}</strong><small>{s}</small></div>))}</div>
      </div></section>

      <section className="sec"><div className="wrap">
        <h2 className="h2 sm">More things I’ve <span className="hl pink">built.</span></h2>
        <div className="pgrid three">{otherProjects.map((p) => (
          <div className="pr" key={p.title} style={{ background: "var(--cream)" }}><h3 style={{ marginTop: 0 }}>{p.title}</h3><p>{p.text}</p>
            <div className="study"><div className="sp" style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div></div></div>
        ))}</div>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="dark">
          <Tag>PLAYGROUND</Tag>
          <h2 className="h2" style={{ margin: "22px 0 16px" }}>Stay curious. Keep making.</h2>
          <p className="lede" style={{ maxWidth: 620, marginBottom: 24 }}>I explore Flask, FastAPI, Streamlit, Tailwind CSS, FlutterFlow, Firebase, Supabase and Desmos API. Git, GitHub, Vercel and Render help me take ideas live.</p>
          <Btn href="/play-ground" onDark>Explore playground</Btn>
          <p className="mono" style={{ marginTop: 28, fontSize: 12 }}>✳ PLAYGROUND.DEV · 3 STUDIES · 01 Curious experiments · 02 Growing ideas · 03 A spark of code</p>
          <p style={{ marginTop: 10, fontWeight: 700 }}>Every idea starts with a question.</p>
        </div>
      </div></section>

      <Faq />
      <Cta />
    </>
  );
}
