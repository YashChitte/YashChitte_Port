import { motion, useReducedMotion } from "framer-motion";
import { Disc3 } from "lucide-react";
import wide from "@/assets/yash-wide.jpg";
import boothCrop from "@/assets/yash-booth-crop.jpg";
import { PERSONAL } from "@/data/personal";
import { bumpHype } from "@/lib/hype";

const ticker = ["Pioneer DDJ-FLX4", "Lift heavy", "Spin loud", "Code by day", "Decks after dark", "Show up daily", "No skips"];

const Sticker = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`brutal-sm absolute z-10 rounded-full px-3 py-1 font-sign text-[10px] sm:text-xs ${className}`}>{children}</span>
);

export function FunHero() {
  const reduce = useReducedMotion();
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const row = [...ticker, ...ticker, ...ticker, ...ticker];
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-10 md:pt-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative">
          <motion.p initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="brutal-sm inline-block -rotate-2 rounded-full bg-white px-4 py-1.5 font-marker text-base">★ the other side of yash ★</motion.p>
          <motion.h1 initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="mt-5 text-[2.5rem] font-black leading-[0.95] sm:text-6xl lg:text-[4.1rem]">
            Code by day.<br />
            <span className="wordart inline-block -rotate-2">Decks &amp; weights</span><br />
            <span className="inline-block rotate-1 bg-t-ink px-3 text-t-bg">after hours.</span>
          </motion.h1>
          <p className="mt-6 max-w-lg"><span className="border-2 border-black bg-white px-2 py-0.5 text-lg font-semibold leading-9 text-black shadow-[3px_3px_0_#000] [box-decoration-break:clone]">I DJ on a {PERSONAL.gear} and I lift. Everything on this page is playable. Spin the decks, load a bar, beat my rep rush, fill the hype meter.</span></p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => { go("booth"); bumpHype(8); }} className="brutal-sm press inline-flex items-center gap-2 rounded-full bg-t-a px-6 py-3 font-fun text-xs font-bold uppercase text-white"><Disc3 className="h-4 w-4 animate-spin" />Hit the decks</button>
            <button onClick={() => go("setup")} className="brutal-sm press rounded-full bg-[#FF3DA5] px-6 py-3 font-fun text-xs font-bold uppercase">See my setup</button>
            <button onClick={() => go("strength")} className="brutal-sm press rounded-full bg-white px-6 py-3 font-fun text-xs font-bold uppercase">Lift something</button>
          </div>
        </div>

        <div className="relative mx-auto h-[470px] w-full max-w-md sm:h-[540px]">
          <motion.figure initial={reduce ? false : { opacity: 0, rotate: 10, y: 30 }} animate={{ opacity: 1, rotate: -5, y: 0 }} transition={{ delay: 0.2, type: "spring", stiffness: 110, damping: 13 }} whileHover={{ rotate: -2, scale: 1.03 }} className="brutal absolute left-0 top-0 w-[68%] bg-white p-2 pb-8">
            <img src={wide} alt="Yash Chitte on the Jersey City waterfront" className="aspect-[4/5] w-full object-cover object-[52%_50%]" />
            <figcaption className="absolute bottom-1.5 left-0 right-0 text-center font-label text-[10px] font-bold">yash, jersey city</figcaption>
            <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 border-2 border-t-ink bg-[#FFE62E]/90" aria-hidden />
          </motion.figure>
          <motion.figure initial={reduce ? false : { opacity: 0, rotate: -12, y: 40 }} animate={{ opacity: 1, rotate: 6, y: 0 }} transition={{ delay: 0.4, type: "spring", stiffness: 110, damping: 13 }} whileHover={{ rotate: 3, scale: 1.03 }} className="brutal absolute bottom-0 right-0 w-[62%] bg-white p-2 pb-8">
            <img src={boothCrop} alt="My DJ booth lit red, with a Pioneer controller and rekordbox on screen" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="absolute bottom-1.5 left-0 right-0 text-center font-label text-[10px] font-bold">the booth, 131 bpm</figcaption>
            <span className="absolute -top-3 right-6 h-6 w-16 rotate-6 border-2 border-t-ink bg-[#FF3DA5]/90" aria-hidden />
          </motion.figure>
          <svg viewBox="0 0 200 200" className="spin-slow absolute -right-3 top-2 z-10 h-28 w-28 sm:h-32 sm:w-32" aria-hidden>
            <circle cx="100" cy="100" r="96" fill="#FF3DA5" stroke="#0c0c14" strokeWidth="5" />
            <defs><path id="circ" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" /></defs>
            <text fontFamily="Unbounded Variable, Arial Black, sans-serif" fontWeight="900" fontSize="20" fill="#0c0c14" letterSpacing="2"><textPath href="#circ">DJ · LIFT · CODE · REPEAT · </textPath></text>
          </svg>
          <Sticker className="-left-2 bottom-24 -rotate-12 bg-[#17D17A]">no skips</Sticker>
          <Sticker className="bottom-2 left-6 rotate-6 bg-white">volume up</Sticker>
          <Sticker className="left-[34%] top-[46%] -rotate-3 bg-[#FFE62E]">new!</Sticker>
        </div>
      </div>
      <div className="-rotate-1 border-y-[3px] border-t-ink bg-t-ink py-3 text-t-bg">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-fun text-lg font-black uppercase" aria-hidden>
          {row.map((t, i) => <span key={i} className="flex items-center gap-10">{t}<span className="text-t-b">★</span></span>)}
        </div>
      </div>
    </section>
  );
}
