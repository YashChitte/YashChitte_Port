import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FunNav } from "@/components/fun/FunNav";
import { FunHero } from "@/components/fun/FunHero";
import { DJBooth } from "@/components/fun/DJBooth";
import { StrengthLab } from "@/components/fun/StrengthLab";
import { InstagramCard } from "@/components/fun/InstagramCard";
import { SetupWindow } from "@/components/fun/SetupWindow";
import { RetroWindow } from "@/components/fun/RetroWindow";
import { SparkleTrail } from "@/components/fun/SparkleTrail";
import { HypeMeter } from "@/components/fun/HypeMeter";
import { Reveal } from "@/components/shared/Reveal";

const Head = ({ tag, title, sub, titleClass = "" }: { tag: string; title: string; sub: string; titleClass?: string }) => (
  <Reveal className="mb-8 max-w-2xl">
    <p className="brutal-sm block w-fit -rotate-1 rounded-full bg-white px-3 py-1 font-lcd text-lg leading-none text-black">{tag}</p>
    <h2 className={`mt-4 text-3xl font-black leading-[0.98] sm:text-5xl ${titleClass}`}>{title}</h2>
    <p className="mt-3"><span className="border-2 border-black bg-white px-2 py-0.5 text-lg font-semibold leading-9 text-black shadow-[3px_3px_0_#000] [box-decoration-break:clone]" style={titleClass.includes("neon") ? { background: "#0c0c14", color: "#fff", borderColor: "#fff", boxShadow: "3px 3px 0 #FF3DA5" } : undefined}>{sub}</span></p>
  </Reveal>
);

/** Hazard tape divider. The copy tells you which zone you just walked into. */
const Tape = ({ text, flip = false }: { text: string; flip?: boolean }) => {
  const row = Array.from({ length: 10 }, () => text);
  return (
    <div className={`relative z-10 my-2 ${flip ? "rotate-1" : "-rotate-1"}`} aria-hidden>
      <div className="hazard h-3" />
      <div className="overflow-hidden bg-t-ink py-1.5 text-[#FFE62E]">
        <div className="marquee flex w-max gap-8 whitespace-nowrap font-sign text-lg">{row.concat(row).map((t, i) => <span key={i}>{t}<span className="ml-8 text-[#FF3DA5]">+</span></span>)}</div>
      </div>
      <div className="hazard h-3" />
    </div>
  );
};

const Fun = () => {
  const [disco, setDisco] = useState(false);
  useEffect(() => { document.title = "Yash Chitte | After hours: DJ and lifting"; window.scrollTo(0, 0); }, []);
  return (
    <div className={`theme-fun sticker-bg min-h-screen overflow-x-hidden ${disco ? "disco-on" : ""}`}>
      <SparkleTrail />
      <HypeMeter />
      <FunNav disco={disco} onDisco={() => setDisco((d) => !d)} />
      <main>
        <FunHero />
        <section id="setup" className="px-4 py-16 md:py-24">
          <div className="mx-auto max-w-6xl">
            <Head tag="00 / the setup" title="My corner" titleClass="!font-marker !normal-case !tracking-normal !font-normal text-[#D4107A] bg-white px-3 inline-block brutal-sm rounded-lg -rotate-1" sub="This is where it happens. Poke the numbered dots to see what's what." />
            <Reveal><SetupWindow /></Reveal>
          </div>
        </section>
        <Tape text="DJ ZONE AHEAD · TURN IT UP ·" />
        <section id="booth" className="border-y-[3px] border-t-ink bg-t-a px-4 py-16 text-white md:py-24">
          <div className="mx-auto max-w-6xl">
            <Head tag="01 / the booth" title="Spin it yourself" titleClass="!font-neon !font-normal !tracking-wider neon-text" sub="Power on, start both decks, slide the crossfader, drag the jog wheels to scratch and smash the pads. Built around the controller I actually play on." />
            <Reveal><RetroWindow title="dj_booth_v1.exe" bar="#FF3DA5"><DJBooth /></RetroWindow></Reveal>
          </div>
        </section>
        <Tape text="DJ ZONE ENDS · LIFTING ZONE BEGINS ·" flip />
        <section id="strength" className="px-4 py-16 md:py-24">
          <div className="mx-auto max-w-6xl">
            <Head tag="02 / strength lab" title="No days off" titleClass="!font-poster !font-normal !tracking-wide !text-5xl sm:!text-7xl bg-black text-[#FFE62E] px-4 py-1 inline-block -rotate-1" sub="Load a barbell, race the clock in Rep Rush, and see the streak behind the work." />
            <StrengthLab />
          </div>
        </section>
        <section id="insta" className="px-4 pb-24">
          <div className="mx-auto max-w-6xl"><Reveal><RetroWindow title="follow_me.html" bar="#9B5CFF"><InstagramCard /></RetroWindow></Reveal></div>
        </section>
      </main>
      <footer className="border-t-[3px] border-t-ink bg-t-ink text-t-bg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 pb-20 text-sm sm:pb-8">
          <p className="font-fun text-xs font-bold uppercase">© {new Date().getFullYear()} Yash Chitte ★ thanks for visiting</p>
          <Link to="/" className="group inline-flex items-center gap-2 font-fun text-xs font-bold uppercase">Back to the professional side <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
        </div>
      </footer>
    </div>
  );
};
export default Fun;
