import { Tag, Cta, Slot } from "@/components/ui";
import { playgroundCaptions } from "@/data/content";
export const metadata = { title: "Playground — Divyani Papalkar" };
export default function Play() {
  return (
    <>
      <section className="page-head"><div className="wrap">
        <Tag>PLAYGROUND</Tag>
        <h1 className="h1">The messy middle.</h1>
        <p className="lede">A space for small coding ideas, ML explorations and app experiments. Learning by trying, building and iterating.</p>
        <div className="studies">{playgroundCaptions.map((c, i) => (
          <div className="study" key={c}><span className="cap">0{i + 1} /</span><div style={{ height: 120 }}><Slot label="image" /></div><h3>{c}</h3></div>
        ))}</div>
      </div></section>
      <Cta />
    </>
  );
}
