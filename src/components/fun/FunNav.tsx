import { ModeSwitch } from "@/components/shared/ModeSwitch";

export function FunNav({ disco, onDisco }: { disco: boolean; onDisco: () => void }) {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const link = "hidden rounded-full px-3 py-1.5 font-fun text-[11px] font-bold uppercase hover:bg-t-ink hover:text-white lg:block";
  const banner = "WELCOME TO MY CORNER OF THE INTERNET  ★  BEST VIEWED WITH VOLUME ON  ★  NO SKIPS  ★  ";
  return (
    <header className="sticky top-0 z-50">
      <div className="overflow-hidden border-b-[3px] border-t-ink bg-t-b py-1 text-white" aria-hidden>
        <div className="marquee flex w-max whitespace-nowrap font-label text-[11px] font-bold" style={{ animationDuration: "18s" }}>
          {[0, 1, 2, 3].map((i) => <span key={i}>{banner}</span>)}
        </div>
      </div>
      <div className="border-b-[3px] border-t-ink bg-t-bg">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4">
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="brutal-sm rounded-full bg-white px-3.5 py-1.5 font-fun text-sm font-black uppercase">Yash</button>
          <nav className="flex items-center gap-1" aria-label="Sections">
            <button className={link} onClick={() => go("setup")}>Setup</button>
            <button className={link} onClick={() => go("booth")}>Booth</button>
            <button className={link} onClick={() => go("strength")}>Strength</button>
            <button className={link} onClick={() => go("insta")}>Instagram</button>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={onDisco} aria-pressed={disco} className={`brutal-sm press hidden rounded-full px-3 py-1.5 font-fun text-[10px] font-bold uppercase sm:block ${disco ? "bg-t-ink text-white" : "bg-[#FFE62E]"}`}>Disco {disco ? "on" : "off"}</button>
            <ModeSwitch current="fun" />
          </div>
        </div>
      </div>
    </header>
  );
}
