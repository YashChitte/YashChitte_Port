import { ArrowUpRight, Instagram } from "lucide-react";
import { PERSONAL } from "@/data/personal";
import { bumpHype } from "@/lib/hype";

export function InstagramCard() {
  return (
    <div className="relative overflow-hidden bg-t-a p-7 text-white sm:p-12">
      <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-t-b opacity-90" />
      <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#FFE62E]" />
      <div className="relative max-w-xl">
        <p className="font-marker text-2xl text-[#FFE62E]">watch the sets!</p>
        <h2 className="mt-3 text-3xl leading-[1] sm:text-5xl !font-sign !font-normal !normal-case !tracking-normal">Mixes, scratches and booth clips live on Instagram.</h2>
        <p className="mt-4 text-lg font-semibold">I post my DJ content at <span className="font-black">@{PERSONAL.instagramHandle}</span>. Come say hi, tell me what to play next.</p>
        {PERSONAL.genres.length > 0 && <ul className="mt-4 flex flex-wrap gap-2">{PERSONAL.genres.map((g) => <li key={g} className="brutal-sm rounded-full bg-white px-3 py-1 text-xs font-bold text-black">{g}</li>)}</ul>}
        <a onClick={() => bumpHype(10)} href={PERSONAL.instagramUrl} target="_blank" rel="noopener noreferrer" className="brutal-sm press mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-fun text-sm font-black uppercase text-black"><Instagram className="h-5 w-5" />Follow @{PERSONAL.instagramHandle}<ArrowUpRight className="h-4 w-4" /></a>
      </div>
    </div>
  );
}
