"use client";
import { useState } from "react";
import { EMAIL } from "@/data/content";

export default function EnquiryForm() {
  const [v, setV] = useState<Record<string, string>>({});
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });
  const ok = !!(v.name && v.email && v.idea);
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); if (!ok) return;
    const body = [`Name: ${v.name}`, `Email: ${v.email}`, `Organisation: ${v.org || "-"}`, `Website: ${v.site || "-"}`, `Looking for: ${v.what || "-"}`, `Scope: ${v.scope || "-"}`, `Timeline: ${v.time || "-"}`, "", v.idea].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry from " + v.name)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form className="form" onSubmit={submit}>
      <span className="tag"><i>✳</i>PROJECT ENQUIRY</span>
      <h3>Let’s build together.</h3>
      <p>Share an idea or opportunity with Divyani.</p>
      <label>Your name *</label><input placeholder="Your full name" onChange={set("name")} required />
      <label>Email address *</label><input type="email" placeholder="you@example.com" onChange={set("email")} required />
      <div className="two">
        <div><label>Company / organisation</label><input placeholder="Your organisation or team" onChange={set("org")} /></div>
        <div><label>Website (optional)</label><input placeholder="https://" onChange={set("site")} /></div>
      </div>
      <label>What are you looking for?</label><input placeholder="e.g. AI/ML, Flutter app, internship" onChange={set("what")} />
      <div className="two">
        <div><label>Project scope</label><input placeholder="Optional / open to discuss" onChange={set("scope")} /></div>
        <div><label>Ideal timeline</label><input placeholder="e.g. 1–2 months" onChange={set("time")} /></div>
      </div>
      <label>Your idea / opportunity *</label><textarea rows={5} placeholder="Tell Divyani about your idea, role or collaboration." onChange={set("idea")} required />
      <small>Divyani uses your details only to reply to your enquiry.</small>
      <button type="submit" className="btn" disabled={!ok} style={{ opacity: ok ? 1 : 0.6 }}>{ok ? "Send enquiry" : "Complete required fields"}<b>↗</b></button>
    </form>
  );
}
