import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { ProSection } from "./ProSection";
import { PERSONAL } from "@/data/personal";

export function ProContact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(PERSONAL.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ } };
  return (
    <>
      <ProSection id="contact" num="05" title="Contact">
        <h2 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">Let's talk about what you're building.</h2>
        <p className="mt-5 max-w-xl text-lg text-t-muted">I'm looking for full-time software, AI and data engineering roles. Email is the fastest way to reach me.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${PERSONAL.email}`} className="inline-flex items-center gap-2 rounded-md bg-t-a px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110">{PERSONAL.email}<ArrowUpRight className="h-4 w-4" /></a>
          <button onClick={copy} className="inline-flex items-center gap-2 rounded-md border border-t-line bg-t-surface px-4 py-3 text-sm font-semibold transition hover:border-t-ink">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy"}</button>
          <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold hover:text-t-a"><Linkedin className="h-4 w-4" />LinkedIn</a>
          <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold hover:text-t-a"><Github className="h-4 w-4" />GitHub</a>
        </div>
      </ProSection>
      <footer className="border-t border-t-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-t-muted">
          <p>© {new Date().getFullYear()} Yash Chitte</p>
          <Link to="/fun" className="group inline-flex items-center gap-2 font-semibold text-t-ink">Want to see the other side? DJ sets and lifting <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
        </div>
      </footer>
    </>
  );
}
