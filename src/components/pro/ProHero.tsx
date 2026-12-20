import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import portrait from "@/assets/yash-portrait.jpg";
import { CountUp } from "@/components/shared/CountUp";
import { PERSONAL } from "@/data/personal";

const metrics = [
  { to: 45, suffix: "%", label: "latency reduction on a production Python system" },
  { to: 85, suffix: "%", label: "less manual processing through test automation" },
  { to: 900, prefix: "$", suffix: "K", label: "revenue in 3 years in regulated financial services" },
  { to: 241, suffix: "", label: "LeetCode problems solved, 150 day streak" },
];

export function ProHero() {
  const reduce = useReducedMotion();
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-60" style={{ backgroundImage: "linear-gradient(hsl(var(--t-line)/0.5) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--t-line)/0.5) 1px, transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(ellipse at 70% 30%, black, transparent 70%)" }} />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 md:pt-20 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <motion.p initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-t-line bg-t-surface px-3 py-1.5 text-[13px] font-medium">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
            Open to full-time roles · Jersey City, NJ
          </motion.p>
          <motion.h1 initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.7 }} className="mt-6 text-[2.6rem] font-semibold leading-[1.03] sm:text-6xl lg:text-[4.2rem]">
            Software engineer building reliable data systems and AI applications.
          </motion.h1>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-6 max-w-xl text-lg leading-relaxed text-t-muted">
            M.S. in Computer Science from Stevens (2026). I design pipelines that stay correct under failure and multi agent systems that are measured, not guessed. Three years in regulated finance taught me to explain technical work in plain language.
          </motion.p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${PERSONAL.email}`} className="inline-flex items-center gap-2 rounded-md bg-t-a px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"><Mail className="h-4 w-4" />Email me</a>
            <button onClick={() => go("projects")} className="inline-flex items-center gap-2 rounded-md border border-t-line bg-t-surface px-5 py-3 text-sm font-semibold transition hover:border-t-ink">View projects <ArrowUpRight className="h-4 w-4" /></button>
            <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-md border border-t-line bg-t-surface transition hover:border-t-ink"><Linkedin className="h-4 w-4" /></a>
            <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-md border border-t-line bg-t-surface transition hover:border-t-ink"><Github className="h-4 w-4" /></a>
          </div>
        </div>

        <motion.figure initial={reduce ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.8 }} className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 rounded-2xl border border-t-line" />
          <img src={portrait} alt="Portrait of Yash Chitte" className="relative aspect-[4/5] w-full rounded-xl object-cover" />
          <figcaption className="absolute -bottom-5 left-4 right-4 rounded-lg border border-t-line bg-t-surface/95 px-4 py-3 shadow-lg backdrop-blur">
            <p className="text-sm font-semibold">Yash Chitte</p>
            <p className="text-xs text-t-muted">M.S. Computer Science, Stevens Institute of Technology</p>
          </figcaption>
        </motion.figure>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-16">
        <dl className="grid grid-cols-2 border-y border-t-line md:grid-cols-4">
          {metrics.map((m, i) => (
            <div key={m.label} className={`px-1 py-6 md:px-6 ${i > 0 ? "md:border-l md:border-t-line" : ""} ${i % 2 === 1 ? "border-l border-t-line md:border-l" : ""}`}>
              <dt className="text-4xl font-semibold tracking-tight md:text-5xl"><CountUp to={m.to} prefix={m.prefix} suffix={m.suffix} /></dt>
              <dd className="mt-2 text-sm leading-snug text-t-muted">{m.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
