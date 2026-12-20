import { useEffect, useRef } from "react";

type Props = { label: string; color: string; playing: boolean; reversing: boolean; bpm: number; onScratch: (speed: number) => void };

/** A jog wheel that spins while the deck plays and can be dragged to scratch. */
export function JogWheel({ label, color, playing, reversing, bpm, onScratch }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const drag = useRef<{ last: number } | null>(null);
  const live = useRef({ playing, reversing, bpm });
  live.current = { playing, reversing, bpm };

  useEffect(() => {
    let raf = 0; let last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      const { playing: p, reversing: r, bpm: b } = live.current;
      if (!drag.current) angle.current += (r ? -720 : p ? 200 * (b / 124) : 0) * dt;
      if (el.current) el.current.style.transform = `rotate(${angle.current}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const ang = (e: React.PointerEvent) => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI; };
  const down = (e: React.PointerEvent) => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); drag.current = { last: ang(e) }; };
  const move = (e: React.PointerEvent) => {
    if (!drag.current) return; const a = ang(e); let d = a - drag.current.last; if (d > 180) d -= 360; if (d < -180) d += 360;
    drag.current.last = a; angle.current += d; if (Math.abs(d) > 1) onScratch(Math.abs(d) / 12);
  };
  const up = () => { drag.current = null; };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[250px] touch-none select-none" aria-label={`${label} jog wheel. Drag to scratch.`}>
      <div className="absolute inset-0 rounded-full transition-shadow duration-300" style={{ background: `conic-gradient(from 0deg, ${color}, #ffffff22 30%, ${color} 60%, #ffffff22 90%, ${color})`, boxShadow: playing ? `0 0 32px ${color}` : "none" }} />
      <div className="absolute inset-[5px] rounded-full bg-[#0c0c14]" />
      <div ref={el} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} className="absolute inset-[10px] cursor-grab rounded-full active:cursor-grabbing" style={{ background: "repeating-radial-gradient(circle at 50% 50%, #17172a 0 3px, #1f1f38 3px 6px)" }}>
        <div className="absolute left-1/2 top-[4%] h-[16%] w-[5px] -translate-x-1/2 rounded-full" style={{ background: color }} />
        <div className="absolute inset-[30%] grid place-items-center rounded-full border-4 border-black/60" style={{ background: color }}>
          <span className="font-fun text-xl font-black text-black/80">{label}</span>
        </div>
        <div className="absolute left-[10%] top-[16%] h-[14%] w-[22%] -rotate-[35deg] rounded-full bg-white/10 blur-[3px]" />
      </div>
    </div>
  );
}
