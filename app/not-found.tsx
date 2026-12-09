import { Btn, Tag } from "@/components/ui";
export default function NotFound() {
  return (
    <section className="nf"><div className="wrap">
      <Tag>PAGE NOT FOUND</Tag>
      <h1 className="h1">404</h1>
      <p className="lede" style={{ margin: "0 auto 26px" }}>This page wandered off. Let’s get you back to something useful.</p>
      <Btn href="/">Back home</Btn>
    </div></section>
  );
}
