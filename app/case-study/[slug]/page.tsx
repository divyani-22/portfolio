import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, GITHUB, LINKEDIN } from "@/data/content";
import { Btn, Tag, Cta, Social } from "@/components/ui";
import Stagger from "@/components/Stagger";
import { ProjectMock, ExpertiseArt } from "@/components/art";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  return { title: p ? `${p.title} — Divyani Papalkar` : "Project" };
}

export default function Detail({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === params.slug);
  const more = projects.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <div className="wrap">
        <div className="crumb"><Link href="/">Home</Link>✦<Link href="/case-study">Work</Link>✦<b>{p.title}</b></div>
        <div className="page-head" style={{ padding: "30px 0 10px" }}>
          <Tag>{p.kind}</Tag>
          <h1 className="h1" style={{ fontSize: "clamp(48px,7vw,100px)" }}>{p.headline[0]}<br />{p.headline[1]}</h1>
          <p className="lede" style={{ marginBottom: 22 }}>{p.summary}</p>
          <div className="cta-btns">
            <Btn href={p.github}>View code</Btn>
            {p.live && <Btn href={p.live} dark>Live demo</Btn>}
          </div>
        </div>
        <div className="meta4">
          <div><small>PROJECT</small><strong>{p.title}</strong></div>
          <div><small>SERVICES</small><strong>{p.services}</strong></div>
          <div><small>TYPE</small><strong>{p.type}</strong></div>
          <div><small>YEAR</small><strong>{p.year}</strong></div>
        </div>
        <div className="cover"><ProjectMock i={idx} slug={p.slug} title={p.title} /></div>
        <Stagger className="kpis">{p.stats.map(([a, b]) => (<div className="kpi" key={b}><strong>{a}</strong>{b}</div>))}</Stagger>
        <p className="mono" style={{ fontSize: 11, marginBottom: 8 }}>FIND ME ONLINE</p>
        <Social />

        <p className="eyebrow" style={{ marginTop: 50 }}>✳ PROJECT STORY</p>
        <div className="story">
          <div><h3>The challenge</h3><p>{p.challenge}</p></div>
          <div><h3>The approach</h3>
            <Stagger className="appr">{p.approach.map(([t, d]) => (<div key={t}><strong>{t}</strong>{d}</div>))}</Stagger></div>
        </div>
        <div className="story"><div><h3>The result</h3></div><p>{p.result}</p></div>
        <div className="id3">
          {[0, 1, 2].map((i) => (<div className="cover shot" style={{ aspectRatio: "4/3", boxShadow: "4px 4px 0 var(--ink)", background: ["var(--blue)", "var(--lime)", "var(--soft)"][i] }} key={i}><ExpertiseArt i={(idx + i) % 4} /></div>))}
        </div>

        <p className="eyebrow" style={{ marginTop: 60 }}>✳ PROJECT TOOLKIT</p>
        <h2 className="h2 sm">A distinct technical approach.</h2>
        <div className="id3">
          <div className="pr"><small className="mono">PROJECT IDENTITY</small><h3>{p.identity}</h3><p>{p.stack}</p></div>
          <div className="pr"><small className="mono">COLOUR / PROJECT STUDY</small>
            <div className="sw"><i style={{ background: "var(--pink)" }} /><i style={{ background: "var(--lime)" }} /><i style={{ background: "var(--paper)" }} /><i style={{ background: "var(--ink)" }} /></div>
            <p style={{ marginTop: 10 }}>Cover · Accent · Paper · Ink</p></div>
          <div className="pr"><small className="mono">TYPE</small><h3 style={{ fontSize: 48 }}>Aa</h3><p>{p.typeLabel}</p></div>
        </div>
        <div className="dark" style={{ marginTop: 30 }}>
          <p className="quote">“{p.note}”</p>
          <p className="mono" style={{ marginTop: 16, fontSize: 11 }}>DIVYANI PAPALKAR / DEVELOPER’S NOTE</p>
        </div>

        <p className="eyebrow" style={{ marginTop: 60 }}>✳ MORE PROJECTS</p>
        <h2 className="h2 sm">More projects worth a look.</h2>
        <div className="morep">{more.map((m, i) => (
          <Link key={m.slug} href={`/case-study/${m.slug}`} className="mini" style={{ background: ["var(--soft)", "var(--lime)", "var(--blue)"][i] }}>
            <span className="mono">{m.n} / {m.year}</span><h3>{m.title}</h3><p>{m.kind}</p></Link>
        ))}</div>
      </div>
      <Cta />
    </>
  );
}
