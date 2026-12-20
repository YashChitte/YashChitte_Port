import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarbellViz, type Plate } from "./BarbellViz";
import { PERSONAL } from "@/data/personal";
import { RetroWindow } from "./RetroWindow";
import { bumpHype } from "@/lib/hype";

const SETS = {
  lb: { bar: 45, plates: [45, 35, 25, 10, 5, 2.5], min: 45, max: 495, step: 5, start: 225 },
  kg: { bar: 20, plates: [25, 20, 15, 10, 5, 2.5, 1.25], min: 20, max: 225, step: 2.5, start: 100 },
} as const;
const COLORS = ["#FF3DA5", "#2D3BFF", "#17D17A", "#FFE62E", "#FF7A1A", "#9B5CFF", "#0c0c14"];

function PlateLoader() {
  const [unit, setUnit] = useState<"lb" | "kg">("lb");
  const [target, setTarget] = useState<number>(SETS.lb.start);
  const [rep, setRep] = useState(0);
  const S = SETS[unit];
  const { perSide, loaded } = useMemo(() => {
    let left = Math.max(0, (target - S.bar) / 2); const out: { w: number; n: number }[] = [];
    (S.plates as readonly number[]).forEach((w) => { const n = Math.floor(left / w + 1e-9); if (n) { out.push({ w, n }); left -= n * w; } });
    return { perSide: out, loaded: target - 2 * left };
  }, [target, S]);
  const plates: Plate[] = perSide.flatMap(({ w, n }) => {
    const idx = (S.plates as readonly number[]).indexOf(w); const r = w / S.plates[0];
    return Array.from({ length: n }, () => ({ h: 50 + r * 64, color: COLORS[idx % COLORS.length], w: 8 + r * 9 }));
  }).slice(0, 8);
  const sw = (u: "lb" | "kg") => { setUnit(u); setTarget(SETS[u].start); };

  return (
    <div className="bg-white p-5 sm:p-7">
      <div className="flex items-center justify-between">
        <h3 className="!font-poster !text-3xl !font-normal !tracking-wide">THE BAR</h3>
        <div className="brutal-sm flex overflow-hidden rounded-full font-fun text-[11px] font-bold uppercase">
          {(["lb", "kg"] as const).map((u) => <button key={u} onClick={() => sw(u)} className={`px-3.5 py-1.5 ${unit === u ? "bg-t-ink text-white" : ""}`}>{u}</button>)}
        </div>
      </div>
      <div className="mt-4 rounded-2xl border-[3px] border-t-ink bg-[#EAF0FF] p-2"><div className="mx-auto max-w-[420px]"><BarbellViz plates={plates} loop={false} rep={rep} /></div></div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button onClick={() => { setRep((r) => r + 1); bumpHype(6); }} className="brutal-sm press order-last shrink-0 rounded-full bg-[#FF3DA5] px-7 py-3.5 font-sign text-base uppercase text-black sm:order-none">Lift it!</button>
        <input type="range" min={S.min} max={S.max} step={S.step} value={target} onChange={(e) => setTarget(+e.target.value)} className="h-8 min-w-[140px] flex-1 accent-[#FF3DA5]" aria-label="Target weight" />
        <p className="w-28 text-right font-poster text-5xl leading-none">{target}<span className="ml-1 text-sm">{unit}</span></p>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold">Per side:</span>
        {perSide.length === 0 ? <span className="brutal-sm rounded-full bg-[#FFE62E] px-3 py-0.5 text-xs font-bold">empty bar</span> : perSide.map(({ w, n }) => <span key={w} className="brutal-sm rounded-full bg-[#FFE62E] px-3 py-0.5 font-label text-xs font-bold">{n} × {w}</span>)}
        {loaded !== target && <span className="text-xs">closest loadable: {loaded} {unit}</span>}
      </div>
      {PERSONAL.prs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {PERSONAL.prs.map((p) => <button key={p.lift} onClick={() => { setUnit("lb"); setTarget(p.lb); }} className="brutal-sm press rounded-full bg-white px-3 py-1 text-xs font-bold">Load my {p.lift} PR</button>)}
        </div>
      )}
    </div>
  );
}

const TIERS = [[35, "Warm-up"], [55, "Working set"], [70, "PR territory"], [Infinity, "Certified menace"]] as const;

function RepRush() {
  const [phase, setPhase] = useState<"idle" | "go" | "done">("idle");
  const [taps, setTaps] = useState(0);
  const [left, setLeft] = useState(10);
  const [best, setBest] = useState(0);
  const [pops, setPops] = useState<{ id: number; x: number }[]>([]);
  const id = useRef(0);

  useEffect(() => { try { setBest(+(localStorage.getItem("repRushBest") || 0)); } catch { /* storage unavailable */ } }, []);
  useEffect(() => {
    if (phase !== "go") return;
    const t0 = performance.now();
    const t = setInterval(() => {
      const r = Math.max(0, 10 - (performance.now() - t0) / 1000); setLeft(r);
      if (r <= 0) { clearInterval(t); setPhase("done"); }
    }, 50);
    return () => clearInterval(t);
  }, [phase]);
  useEffect(() => {
    if (phase !== "done") return;
    setBest((b) => { const nb = Math.max(b, taps); try { localStorage.setItem("repRushBest", String(nb)); } catch { /* storage unavailable */ } return nb; });
  }, [phase, taps]);

  const tap = () => {
    if (phase === "done") return; bumpHype(1.2);
    if (phase === "idle") { setPhase("go"); setTaps(1); setLeft(10); } else setTaps((n) => n + 1);
    const p = { id: ++id.current, x: 20 + Math.random() * 60 }; setPops((a) => [...a.slice(-6), p]); setTimeout(() => setPops((a) => a.filter((q) => q.id !== p.id)), 700);
  };
  const reset = () => { setPhase("idle"); setTaps(0); setLeft(10); };
  const tier = TIERS.find(([lim]) => taps < lim)![1];

  return (
    <div className="relative h-full overflow-hidden bg-[#FF3DA5] p-5 text-black sm:p-7">
      <div className="flex items-center justify-between">
        <h3 className="!font-poster !text-3xl !font-normal !tracking-wide">REP RUSH</h3>
        <p className="font-lcd text-2xl leading-none">BEST: {best}</p>
      </div>
      <p className="mt-1 text-sm font-medium">Tap as many reps as you can in 10 seconds.</p>
      <div className="mt-4 h-4 overflow-hidden rounded-full border-[3px] border-black bg-white"><div className="h-full bg-black transition-[width] duration-75" style={{ width: `${(left / 10) * 100}%` }} /></div>
      <div className="relative mt-4">
        <button onPointerDown={tap} disabled={phase === "done"} className="press grid h-44 w-full place-items-center rounded-2xl border-[3px] border-black bg-[#FFE62E] shadow-[6px_6px_0_#000] disabled:opacity-80" aria-label="Tap to count a rep">
          <span className="text-center"><span className="block font-poster text-8xl leading-none">{taps}</span><span className="mt-2 block font-fun text-xs font-bold uppercase">{phase === "idle" ? "tap to start" : phase === "go" ? `${left.toFixed(1)}s` : tier}</span></span>
        </button>
        <AnimatePresence>
          {pops.map((p) => <motion.span key={p.id} initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: -70 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} className="pointer-events-none absolute top-6 font-fun text-lg font-black" style={{ left: `${p.x}%` }}>+1</motion.span>)}
        </AnimatePresence>
      </div>
      {phase === "done" && <button onClick={reset} className="brutal-sm press mt-4 rounded-full bg-white px-5 py-2.5 font-fun text-xs font-bold uppercase">Go again</button>}
    </div>
  );
}

function StreakGrid() {
  const [shown, setShown] = useState(0); const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); let n = 0; const t = setInterval(() => { n += 3; setShown(Math.min(150, n)); if (n >= 150) clearInterval(t); }, 18); }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="h-full bg-[#17D17A] p-5 text-black sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h3 className="!font-poster !text-3xl !font-normal !tracking-wide">STREAK LOG</h3>
        <p className="font-poster text-6xl leading-none">{shown}</p>
      </div>
      <div className="mt-4 grid grid-cols-[repeat(25,minmax(0,1fr))] gap-1" aria-hidden>
        {Array.from({ length: 150 }).map((_, i) => <span key={i} className={`aspect-square rounded-[3px] border border-black/60 transition-colors duration-200 ${i < shown ? "bg-black" : "bg-white/50"}`} />)}
      </div>
      <p className="mt-4 font-marker text-base leading-snug">One LeetCode problem a day for 150 days straight. Same rule as the gym: the session you skip is the one that counts.</p>
    </div>
  );
}

export function StrengthLab() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="lg:col-span-2"><RetroWindow title="plate_loader.exe" bar="#2D3BFF"><PlateLoader /></RetroWindow></div>
      <RetroWindow title="rep_rush.exe" bar="#FF3DA5" bodyClass="h-full"><RepRush /></RetroWindow>
      <RetroWindow title="streak_150.dat" bar="#17D17A" bodyClass="h-full"><StreakGrid /></RetroWindow>
      {PERSONAL.prs.length > 0 && (
        <div className="brutal rounded-3xl bg-white p-5 sm:p-7 lg:col-span-2">
          <h3 className="!font-poster !text-3xl !font-normal !tracking-wide">PR BOARD</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">{PERSONAL.prs.map((p) => <li key={p.lift} className="brutal-sm rounded-2xl bg-[#FFE62E] p-4"><p className="text-xs font-bold uppercase">{p.lift}</p><p className="font-fun text-3xl font-black">{p.lb}<span className="text-sm"> lb</span></p></li>)}</ul>
        </div>
      )}
    </div>
  );
}
