import { Counter } from "./ui";

export default function AboutBand() {
  return (
    <div className="dark band">
      <span className="tag"><span className="dot" />ABOUT ME</span>
      <div className="band-split">
        <h2 className="h2 band-head">A little more<br /><span className="hl">about me.</span></h2>
        <div className="band-side">
          <p className="lede">Second-year B.Tech Computer Science (AI &amp; ML) student at Pimpri Chinchwad College of Engineering (PCCoE), Pune (2025–present), CGPA 8.10. I build end-to-end AI products across healthcare, agritech, climate and fintech.</p>
          <div className="note-card">
            <span className="mono">✳ WHAT DRIVES ME</span>
            <h4>Solve real problems. Build things that work.</h4>
          </div>
        </div>
      </div>
      <div className="stats">
        <div className="stat"><Counter to={7} /><span>End-to-end AI projects</span></div>
        <div className="stat"><Counter to={4} /><span>Domains explored</span></div>
        <div className="stat"><Counter to={200} suffix="+" /><span>LeetCode problems solved</span></div>
        <div className="stat"><Counter to={8.1} decimals={2} /><span>CGPA at PCCoE</span></div>
      </div>
    </div>
  );
}
