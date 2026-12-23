import { Tag, FolderStack, Cta } from "@/components/ui";
import { otherProjects } from "@/data/content";
import Stagger from "@/components/Stagger";
export const metadata = { title: "Projects — Divyani Papalkar" };
export default function Work() {
  return (
    <>
      <section className="page-head"><div className="wrap">
        <Tag>SELECTED WORK</Tag>
        <h1 className="h1">Made with curiosity.</h1>
        <p className="lede">Six AI and app projects solving problems in healthcare, climate, agritech, fintech and workplace feedback.</p>
      </div></section>
      <section className="work" style={{ borderRadius: 56 }}><div className="wrap">
        <div className="meta"><span>ARCHIVE. END OF SELECTED FILES</span><span>✳ ALL PROJECTS · SELECTED FILES</span><em>2026</em></div>
        <FolderStack />
      </div></section>
      <section className="sec"><div className="wrap">
        <h2 className="h2 sm">More things I’ve <span className="hl pink">built.</span></h2>
        <Stagger className="pgrid three">{otherProjects.map((p) => (
          <div className="pr" key={p.title} id={p.title.toLowerCase().replace(/\s+/g, "-")}>
            <h3 style={{ marginTop: 0 }}>{p.title}</h3>
            <p>{p.text}</p>
            <div className="sp">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            <div className="cardlinks">
              {p.link && <a className="btn small" href={p.link} target="_blank" rel="noreferrer">Code<b>↗</b></a>}
              {p.live && <a className="btn small" href={p.live} target="_blank" rel="noreferrer">Live demo<b>↗</b></a>}
            </div>
          </div>
        ))}</Stagger>
      </div></section>

      <Cta />
    </>
  );
}
