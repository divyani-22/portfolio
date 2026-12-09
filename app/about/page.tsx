import { Btn, Tag, Slot, Cta } from "@/components/ui";
import { experience, toolkit, achievements, certifications, otherProjects, GITHUB, LINKEDIN, EMAIL } from "@/data/content";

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

      <section className="sec"><div className="wrap">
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
          <div className="pr" key={p.title}>
            <h3 style={{ marginTop: 0 }}>{p.title}</h3>
            <p>{p.text}</p>
            <div className="sp">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            <a className="btn small" href={p.link} target="_blank" rel="noreferrer">View project<b>↗</b></a>
          </div>
        ))}</div>
      </div></section>

      <Cta />
    </>
  );
}
