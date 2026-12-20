import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { ProSection } from "./ProSection";
import { EXPERIENCE } from "@/data/content";

export function ProExperience() {
  const [open, setOpen] = useState<string | null>(EXPERIENCE[0].id);
  return (
    <ProSection id="experience" num="02" title="Experience" tint>
      <ul className="divide-y divide-t-line border-y border-t-line">
        {EXPERIENCE.map((j) => {
          const isOpen = open === j.id;
          return (
            <li key={j.id}>
              <button onClick={() => setOpen(isOpen ? null : j.id)} aria-expanded={isOpen} className="group grid w-full grid-cols-[1fr_auto] items-start gap-4 py-6 text-left md:grid-cols-[170px_1fr_auto]">
                <span className="font-label text-xs text-t-muted md:col-start-1 md:row-start-1 md:pt-1.5">{j.when}</span>
                <span className="col-span-2 row-start-2 md:col-span-1 md:col-start-2 md:row-start-1">
                  <span className="block text-xl font-semibold tracking-tight transition-colors group-hover:text-t-a">{j.role}</span>
                  <span className="block text-t-muted">{j.org} · {j.where}</span>
                </span>
                <span className={`row-start-1 col-start-2 grid h-8 w-8 place-items-center justify-self-end rounded-full border border-t-line transition md:col-start-3 md:row-start-1 ${isOpen ? "rotate-45 bg-t-ink text-t-bg" : "group-hover:border-t-ink"}`}><Plus className="h-4 w-4" /></span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <ul className="space-y-3 pb-7 md:ml-[170px]">
                      {j.points.map((p) => <li key={p} className="flex gap-3 text-t-ink/80"><span className="mt-2.5 h-px w-4 flex-none bg-t-a" />{p}</li>)}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </ProSection>
  );
}
