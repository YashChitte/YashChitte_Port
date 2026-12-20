import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ProSection } from "./ProSection";
import { IdempotencyDemo } from "./IdempotencyDemo";
import { PROJECTS } from "@/data/content";

const cats = ["All", "Systems", "AI", "Data", "Web"];

export function ProProjects() {
  const [cat, setCat] = useState("All");
  const shown = PROJECTS.filter((p) => cat === "All" || p.cat === cat);
  return (
    <ProSection id="projects" num="03" title="Selected projects">
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${cat === c ? "border-t-ink bg-t-ink text-t-bg" : "border-t-line bg-t-surface text-t-muted hover:border-t-ink hover:text-t-ink"}`}>{c}</button>
        ))}
      </div>
      <motion.ul layout className="divide-y divide-t-line border-y border-t-line">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <motion.li layout key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group py-8">
              <div className="grid gap-5 md:grid-cols-[56px_1fr]">
                <span className="font-label text-xs text-t-muted md:pt-2">{String(PROJECTS.indexOf(p) + 1).padStart(2, "0")}</span>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
                    <span className="font-label text-xs text-t-a">{p.cat}</span>
                  </div>
                  <p className="text-t-muted">{p.sub}</p>
                  <p className="mt-4 max-w-2xl leading-relaxed text-t-ink/80">{p.desc}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="rounded border border-t-line bg-t-surface px-2 py-0.5 font-label text-[11px]">{s}</li>)}</ul>
                  {p.featured && <div className="mt-6 max-w-2xl"><IdempotencyDemo /></div>}
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition hover:text-t-a">View source <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </ProSection>
  );
}
