import type { ReactNode } from "react";
import { Reveal } from "@/components/shared/Reveal";

export function ProSection({ id, num, title, children, tint = false }: { id: string; num: string; title: string; children: ReactNode; tint?: boolean }) {
  return (
    <section id={id} className={tint ? "bg-t-surface" : ""}>
      <div className="mx-auto max-w-6xl border-t border-t-line px-5 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[200px_1fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="font-label text-xs text-t-a">{num}</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h2>
            </div>
          </Reveal>
          <div>{children}</div>
        </div>
      </div>
    </section>
  );
}
