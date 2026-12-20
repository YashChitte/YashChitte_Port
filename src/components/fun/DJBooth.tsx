import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Power, Wand2 } from "lucide-react";
import { DJEngine, PAD_NAMES } from "@/lib/djEngine";
import { JogWheel } from "./JogWheel";
import { PERSONAL } from "@/data/personal";
import { bumpHype } from "@/lib/hype";

const PAD_COLORS = ["#FF3DA5", "#2D3BFF", "#17D17A", "#FFE62E", "#FF7A1A", "#9B5CFF", "#00D1FF", "#FF3B3B"];
const PAD_KEYS = ["1", "2", "3", "4", "5", "6", "7", "8"];

export function DJBooth() {
  const engine = useRef<DJEngine | null>(null);
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState([false, false]);
  const [bpm, setBpm] = useState(124);
  const [xf, setXf] = useState(50);
  const [filters, setFilters] = useState([0, 0]);
  const [hit, setHit] = useState<number | null>(null);
  const [rewind, setRewind] = useState(false);
  const [auto, setAuto] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const waveA = useRef<HTMLCanvasElement>(null);
  const waveB = useRef<HTMLCanvasElement>(null);
  const live = useRef({ playing, xf });
  live.current = { playing, xf };

  const power = () => { if (!engine.current) engine.current = new DJEngine(); engine.current.init(); setOn(true); bumpHype(10); };
  useEffect(() => () => engine.current?.dispose(), []);

  const toggle = useCallback((i: number) => {
    const e = engine.current; if (!e) return; bumpHype(6);
    setPlaying((p) => { const n = [...p]; n[i] = !n[i]; e.setPlaying(i, n[i]); return n; });
  }, []);
  const pad = useCallback((i: number) => {
    const e = engine.current; if (!e) return; bumpHype(3); e.pad(i); setHit(i); setTimeout(() => setHit((h) => (h === i ? null : h)), 160);
    if (i === 7) { setRewind(true); setTimeout(() => setRewind(false), 750); }
  }, []);

  useEffect(() => { engine.current?.setBpm(bpm); }, [bpm]);
  useEffect(() => { engine.current?.setCrossfade(xf / 100); }, [xf]);
  useEffect(() => { filters.forEach((f, i) => engine.current?.setFilter(i, f / 100)); }, [filters]);

  useEffect(() => {
    if (!auto) return; let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { setXf(Math.round(50 + 50 * Math.sin((t - t0) / 2200))); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [auto]);

  useEffect(() => {
    if (!on) return;
    const h = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase(); const pi = PAD_KEYS.indexOf(k);
      if (pi >= 0) pad(pi); else if (k === "q") toggle(0); else if (k === "p") toggle(1);
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [on, pad, toggle]);

  useEffect(() => {
    const c = canvas.current; if (!c) return; const g = c.getContext("2d")!; const data = new Uint8Array(64); let raf = 0;
    const draw = (t: number) => {
      const w = (c.width = c.clientWidth * 2), h = (c.height = c.clientHeight * 2); g.clearRect(0, 0, w, h);
      engine.current?.levels(data); const n = 24, bw = w / n;
      for (let i = 0; i < n; i++) {
        const live = engine.current ? data[i] / 255 : 0; const v = Math.max(live, 0.05 + 0.03 * Math.sin(t / 400 + i));
        g.fillStyle = PAD_COLORS[i % PAD_COLORS.length]; g.fillRect(i * bw + 3, h - v * h, bw - 6, v * h);
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw); return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const cs = [waveA.current, waveB.current]; if (!cs[0] || !cs[1]) return;
    const hist = [[] as number[][], [] as number[][]]; const data = new Uint8Array(64); let raf = 0; let last = 0;
    const draw = (t: number) => {
      const { playing: pl, xf: x } = live.current;
      if (t - last > 28) {
        last = t; engine.current?.levels(data);
        const band = (a: number, b: number) => { let s = 0; for (let i = a; i < b; i++) s += data[i]; return s / (b - a) / 255; };
        [0, 1].forEach((i) => {
          const w = i === 0 ? Math.cos((x / 100) * Math.PI / 2) : Math.sin((x / 100) * Math.PI / 2);
          const k = pl[i] ? 0.35 + w * 0.65 : 0.04;
          hist[i].push([band(0, 4) * k, band(4, 14) * k, band(14, 34) * k]); if (hist[i].length > 400) hist[i].shift();
        });
      }
      cs.forEach((c, i) => {
        const g = c!.getContext("2d")!; const w = (c!.width = c!.clientWidth * 2), h = (c!.height = c!.clientHeight * 2); g.clearRect(0, 0, w, h);
        const cols = ["#FF3B3B", "#17D17A", "#00D1FF"]; const n = Math.floor(w / 6); const hs = hist[i].slice(-n);
        hs.forEach((s, j) => { const px = w - (hs.length - j) * 6; s.forEach((v, b) => { g.fillStyle = cols[b]; const bh = Math.min(1, v * 1.6) * h * 0.5; g.fillRect(px, h / 2 - bh, 4, bh * 2); }); });
        g.fillStyle = "#fff"; g.fillRect(w - 10, 0, 3, h);
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw); return () => cancelAnimationFrame(raf);
  }, []);

  const A = "#FF3DA5", B = "#00D1FF";
  const knob = (i: number, label: string) => (
    <label className="block text-center text-[11px] font-bold uppercase text-white/70">
      {label} filter
      <input type="range" min={-100} max={100} value={filters[i]} onChange={(e) => setFilters((f) => f.map((v, k) => (k === i ? +e.target.value : v)))} onDoubleClick={() => setFilters((f) => f.map((v, k) => (k === i ? 0 : v)))} className="mt-2 w-full accent-white" />
      <span className="font-label text-[10px] normal-case text-white/50">low cut · open · high cut</span>
    </label>
  );

  return (
    <div className="relative overflow-hidden bg-[#0c0c14] p-4 text-white sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="font-lcd text-2xl leading-none text-[#17D17A]">&gt; BOOTH MODELED ON MY {PERSONAL.gear.toUpperCase()}_</p>
        <p className="font-lcd text-lg leading-none text-white/60">KEYS: 1-8 PADS / Q DECK A / P DECK B</p>
      </div>

      <div className="mb-5 space-y-1.5" aria-hidden>
        <canvas ref={waveA} className="h-12 w-full rounded bg-black/60 ring-1 ring-white/10" />
        <canvas ref={waveB} className="h-12 w-full rounded bg-black/60 ring-1 ring-white/10" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_minmax(220px,0.7fr)_1fr]">
        <div>
          <JogWheel label="A" color={A} playing={playing[0]} reversing={rewind} bpm={bpm} onScratch={(s) => { engine.current?.scratch(s); bumpHype(0.4); }} />
          <button onClick={() => toggle(0)} disabled={!on} className="mx-auto mt-4 flex w-full max-w-[250px] items-center justify-center gap-2 rounded-xl py-3 font-sign text-base text-black transition hover:brightness-110 disabled:opacity-40" style={{ background: A }}>{playing[0] ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}Deck A</button>
          <div className="mx-auto mt-4 max-w-[250px]">{knob(0, "A")}</div>
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-2xl bg-white/5 p-4">
          <canvas ref={canvas} className="h-28 w-full rounded-lg bg-black/40" aria-label="Level meters" />
          <label className="block text-center text-[11px] font-bold uppercase text-white/70">Crossfader
            <input type="range" min={0} max={100} value={xf} onChange={(e) => { setAuto(false); setXf(+e.target.value); }} className="mt-2 h-8 w-full accent-white" aria-label="Crossfader" />
            <span className="flex justify-between font-label text-[10px] normal-case text-white/50"><span>A</span><span>B</span></span>
          </label>
          <label className="block text-center text-[11px] font-bold uppercase text-white/70">Tempo {bpm} BPM
            <input type="range" min={90} max={135} value={bpm} onChange={(e) => setBpm(+e.target.value)} className="mt-2 w-full accent-white" />
          </label>
          <button onClick={() => { setAuto((a) => !a); bumpHype(6); }} disabled={!on} className={`flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 py-2.5 text-xs font-bold uppercase transition hover:border-white disabled:opacity-40 ${auto ? "bg-white text-black" : ""}`}><Wand2 className="h-4 w-4" />{auto ? "Autopilot on" : "Autopilot mix"}</button>
        </div>

        <div>
          <JogWheel label="B" color={B} playing={playing[1]} reversing={rewind} bpm={bpm} onScratch={(s) => { engine.current?.scratch(s); bumpHype(0.4); }} />
          <button onClick={() => toggle(1)} disabled={!on} className="mx-auto mt-4 flex w-full max-w-[250px] items-center justify-center gap-2 rounded-xl py-3 font-sign text-base text-black transition hover:brightness-110 disabled:opacity-40" style={{ background: B }}>{playing[1] ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}Deck B</button>
          <div className="mx-auto mt-4 max-w-[250px]">{knob(1, "B")}</div>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-4 gap-2 sm:gap-3 md:grid-cols-8">
        {PAD_NAMES.map((n, i) => (
          <button key={n} onPointerDown={() => pad(i)} disabled={!on} className="relative aspect-[4/3] rounded-xl p-2 text-left text-black transition-transform disabled:opacity-40" style={{ background: PAD_COLORS[i], transform: hit === i ? "scale(0.92)" : undefined, boxShadow: hit === i ? `0 0 28px ${PAD_COLORS[i]}` : `inset 0 -5px 0 #00000033` }}>
            <span className="font-label text-[10px] font-bold opacity-70">{PAD_KEYS[i]}</span>
            <span className="absolute bottom-2 left-2 font-sign text-[10px] leading-tight sm:text-xs">{n}</span>
          </button>
        ))}
      </div>

      {!on && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-[#0c0c14]/90 backdrop-blur-sm">
          <div className="text-center">
            <button onClick={power} className="press mx-auto flex items-center gap-3 rounded-full border-[3px] border-black bg-[#FFE62E] px-8 py-5 font-sign text-xl text-black shadow-[6px_6px_0_#FF3DA5]"><Power className="h-6 w-6" />Power on the booth</button>
            <p className="mt-4 font-label text-xs text-white/60">Turn your volume up a bit. Sound only starts after you press this.</p>
          </div>
        </div>
      )}
    </div>
  );
}
