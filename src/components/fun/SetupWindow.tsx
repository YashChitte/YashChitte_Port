import { useState } from "react";
import booth from "@/assets/yash-booth.jpg";
import { RetroWindow } from "./RetroWindow";
import { bumpHype } from "@/lib/hype";
import { PERSONAL } from "@/data/personal";

const SPOTS = [
  { id: "controller", x: 58, y: 56, title: PERSONAL.gear, body: "Two jog wheels, performance pads, a crossfader. This is where the booth below came from." },
  { id: "screen", x: 38, y: 27, title: "rekordbox on a curved screen", body: "Waveforms, cue points and the track list. The screen in this shot reads 131 BPM." },
  { id: "lights", x: 48, y: 45, title: "LED light bars", body: "Because a set without a light show is just a playlist." },
  { id: "speaker", x: 77, y: 35, title: "Desk speakers", body: "Small round speakers for late sessions. The neighbors say thank you." },
  { id: "lamp", x: 93, y: 9, title: "Mood lamp", body: "The red glow is on purpose." },
] as const;

export function SetupWindow() {
  const [sel, setSel] = useState<string>("controller");
  const cur = SPOTS.find((s) => s.id === sel)!;
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,420px)_1fr]">
      <RetroWindow title="setup_photo.jpg" bar="#FF3DA5">
        <div className="relative">
          <img src={booth} alt="My DJ setup: a Pioneer DDJ-FLX4 controller, rekordbox on a curved monitor and LED light bars in a red lit room" className="block w-full" />
          {SPOTS.map((s) => (
            <button key={s.id} onClick={() => { setSel(s.id); bumpHype(4); }} aria-label={s.title} aria-pressed={sel === s.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <span className={`relative grid h-8 w-8 place-items-center rounded-full border-[3px] border-black font-label text-[11px] font-black text-black ${sel === s.id ? "bg-[#FFE62E]" : "bg-white"}`}>
                <span className="absolute inset-0 animate-ping rounded-full bg-white/70" />
                <span className="relative">{SPOTS.indexOf(s) + 1}</span>
              </span>
            </button>
          ))}
        </div>
      </RetroWindow>
      <div className="space-y-4">
        <div className="brutal rounded-2xl bg-white p-5 text-black sm:p-6">
          <p className="font-label text-xs font-bold uppercase text-black"><span className="mr-1 rounded bg-[#FFE62E] px-1.5 py-0.5">spot {SPOTS.indexOf(cur) + 1} of {SPOTS.length}</span></p>
          <h3 className="mt-1 text-xl leading-tight sm:text-2xl !font-marker !normal-case !tracking-normal !font-normal">{cur.title}</h3>
          <p className="mt-2 text-lg font-medium">{cur.body}</p>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {SPOTS.map((s, i) => (
            <li key={s.id}><button onClick={() => { setSel(s.id); bumpHype(3); }} className={`press brutal-sm w-full rounded-xl px-4 py-3 text-left font-semibold text-black ${sel === s.id ? "bg-[#FFE62E]" : "bg-white"}`}><span className="mr-2 font-label text-xs">{i + 1}.</span>{s.title}</button></li>
          ))}
        </ul>
        <p className="font-marker text-lg text-black"><span className="border-2 border-black bg-white px-2 py-0.5">&larr; tap the dots on the photo, or the list.</span></p>
      </div>
    </div>
  );
}
