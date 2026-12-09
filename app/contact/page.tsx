import EnquiryForm from "@/components/EnquiryForm";
import { Btn, Tag, Social } from "@/components/ui";
import { nextSteps } from "@/data/content";
export const metadata = { title: "Contact Divyani Papalkar — AI/ML & Flutter Developer" };
export default function Contact() {
  return (
    <>
      <section className="page-head"><div className="wrap">
        <Tag>CONTACT</Tag>
        <h1 className="h1">Have an idea?<br />Let’s talk.</h1>
        <div className="contact-grid" style={{ marginTop: 30 }}>
          <div>
            <p className="eyebrow">✳ GOOD IDEAS INSIDE</p>
            <p className="lede" style={{ margin: "12px 0", maxWidth: 520 }}>An AI idea, a Flutter app, an internship or an open-source collaboration? Tell me what you’re working on and how I can help.</p>
            <Social />
            <div className="statrow">
              <div><strong>1:1</strong><span>Direct contact</span></div>
              <div><strong>Clear</strong><span>Next steps</span></div>
              <div><strong>Open</strong><span>Ideas welcome</span></div>
            </div>
            <div className="status">
              <span className="mono" style={{ fontSize: 11 }}>CURRENT STATUS</span>
              <h3>Available for select projects.</h3>
              <p>AI projects, Flutter apps, internships and open-source work welcome.</p>
              <p className="mono" style={{ fontSize: 11, marginTop: 10 }}>PUNE / OPEN TO COLLABORATE</p>
            </div>
            <div className="helps">
              <p className="eyebrow">Things I can help with</p>
              <ul><li>Full-stack web development</li><li>AI/ML & intelligent products</li><li>Flutter & cross-platform apps</li><li>AI integration</li></ul>
              <p className="mono" style={{ fontSize: 11, marginTop: 14 }}>YOU’LL TALK TO — Divyani Papalkar · AI/ML & Flutter Developer</p>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
        <p className="eyebrow">✳ NEXT STEPS</p>
        <h2 className="h2 sm" style={{ margin: "10px 0 8px" }}>From hello to kickoff.</h2>
        <p className="lede">Three straightforward steps, from the first conversation to a clear plan.</p>
        <div className="steps">{nextSteps.map(([n, t, d, c]) => (
          <div className="step" key={n}><span className="no">{n}</span><h3>{t}</h3><p>{d}</p><span className="chip lime">{c}</span></div>
        ))}</div>
      </div></section>

      <section className="sec"><div className="wrap center">
        <p className="eyebrow">✳ SELECTED WORK</p>
        <h2 className="h2 sm" style={{ margin: "10px 0 8px" }}>See what I’ve been making.</h2>
        <p className="lede" style={{ margin: "0 auto 24px" }}>Take a look at the projects and the thinking behind them.</p>
        <Btn href="/case-study">Explore work</Btn>
      </div></section>
    </>
  );
}
