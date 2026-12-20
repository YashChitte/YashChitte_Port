import { ProSection } from "./ProSection";
import { Reveal } from "@/components/shared/Reveal";
import { SKILLS } from "@/data/content";

export function ProSkills() {
  return (
    <ProSection id="skills" num="04" title="Skills" tint>
      <Reveal>
      <div className="grid gap-px overflow-hidden rounded-xl border border-t-line bg-t-line md:grid-cols-2">
        {Object.entries(SKILLS).map(([group, items], i) => (
          <div key={group} className={`bg-t-bg p-6 ${i === Object.keys(SKILLS).length - 1 && Object.keys(SKILLS).length % 2 ? "md:col-span-2" : ""}`}>
            <h3 className="font-label text-xs uppercase text-t-a">{group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((s) => <li key={s} className="rounded-md border border-t-line bg-t-surface px-3 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-t-ink">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
      </Reveal>
    </ProSection>
  );
}
