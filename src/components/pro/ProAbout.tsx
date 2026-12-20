import { BookOpen, ExternalLink } from "lucide-react";
import { ProSection } from "./ProSection";
import { Reveal } from "@/components/shared/Reveal";
import { EDUCATION } from "@/data/content";

export function ProAbout() {
  return (
    <ProSection id="about" num="01" title="About">
      <Reveal>
        <p className="max-w-2xl text-2xl font-medium leading-snug tracking-tight md:text-[1.7rem]">
          I like systems that stay correct when things go wrong, and I like explaining them simply. I came to engineering after three years in licensed financial services, where accuracy and clear disclosure were part of every transaction.
        </p>
      </Reveal>
      <Reveal className="mt-12">
      <div className="grid gap-px overflow-hidden rounded-xl border border-t-line bg-t-line md:grid-cols-2">
        {EDUCATION.map((e) => (
          <div key={e.degree} className="bg-t-surface p-6">
            <p className="font-label text-xs text-t-a">{e.when}</p>
            <h3 className="mt-2 text-lg font-semibold leading-snug">{e.degree}</h3>
            <p className="text-t-muted">{e.school} · {e.place}</p>
            <p className="mt-3 text-sm font-medium">{e.score}</p>
            <p className="mt-2 text-sm text-t-muted">{e.note}</p>
          </div>
        ))}
      </div>
      </Reveal>
      <Reveal className="mt-6">
        <a href="https://technikwissen.eu/volume-24-issue-5-2024/" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 rounded-xl border border-t-line bg-t-surface p-6 transition hover:border-t-ink">
          <BookOpen className="mt-1 h-5 w-5 flex-none text-t-a" />
          <div className="flex-1">
            <p className="font-label text-xs text-t-muted">Publication · TechnikWissen, Vol. 24, Issue 5 · 2024</p>
            <h3 className="mt-1 font-semibold leading-snug">Next-Gen Diagnosis: Deep Learning for Cervical Spine Fracture Detection</h3>
            <p className="mt-2 text-sm text-t-muted">A CNN-based approach to detecting C1–C7 fractures from CT imaging, aimed at faster diagnosis in emergency settings.</p>
          </div>
          <ExternalLink className="h-4 w-4 flex-none text-t-muted transition group-hover:text-t-a" />
        </a>
      </Reveal>
    </ProSection>
  );
}
