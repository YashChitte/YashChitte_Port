import { useEffect, useRef, useState } from "react";
import { confetti } from "@/lib/hype";

/** Fills as you play with things. Full bar = confetti and a level up. */
export function HypeMeter() {
  const [v, setV] = useState(0);
  const [lvl, setLvl] = useState(1);
  const idle = useRef(0);
  const [awake, setAwake] = useState(false);

  useEffect(() => {
    const on = (e: Event) => { idle.current = performance.now(); setAwake(true); setV((x) => x + ((e as CustomEvent<number>).detail ?? 3)); };
    window.addEventListener("hype", on);
    const t = setInterval(() => { if (performance.now() - idle.current > 3500) setAwake(false); if (performance.now() - idle.current > 2500) setV((x) => Math.max(0, x - 2)); }, 500);
    return () => { window.removeEventListener("hype", on); clearInterval(t); };
  }, []);
  useEffect(() => { if (v >= 100) { setV(0); setLvl((l) => l + 1); confetti(window.innerWidth * 0.5, window.innerHeight * 0.4, 110); } }, [v]);

  return (
    <div className={`brutal-sm pointer-events-none fixed bottom-3 right-3 z-[60] w-40 rounded-lg bg-white/95 p-2 text-black transition-opacity duration-300 sm:w-52 ${awake ? "opacity-100" : "opacity-20"}`} aria-live="polite">
      <div className="flex items-center justify-between font-lcd text-lg leading-none"><span>HYPE METER</span><span>LV {lvl}</span></div>
      <div className="mt-1.5 h-3.5 overflow-hidden border-2 border-t-ink bg-white"><div className="h-full transition-[width] duration-200" style={{ width: `${Math.min(100, v)}%`, background: "repeating-linear-gradient(45deg,#FF3DA5 0 8px,#FFE62E 8px 16px)" }} /></div>
      <p className="mt-1 font-marker text-[11px] opacity-70">play with stuff to fill it</p>
    </div>
  );
}
