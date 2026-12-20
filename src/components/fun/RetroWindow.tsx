import { useState, type ReactNode } from "react";

/** Old-school window chrome. The yellow button collapses it, because why not. */
export function RetroWindow({ title, children, bar = "#2D3BFF", className = "", bodyClass = "" }: { title: string; children: ReactNode; bar?: string; className?: string; bodyClass?: string }) {
  const [open, setOpen] = useState(true);
  return (
    <div className={`brutal overflow-hidden rounded-xl bg-white ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b-[3px] border-t-ink px-3 py-2 text-white" style={{ background: `linear-gradient(90deg, ${bar}, #FF3DA5)` }}>
        <p className="truncate font-lcd text-xl leading-none tracking-wider">▶ {title}</p>
        <div className="flex gap-1.5" aria-label="Window controls">
          <button onClick={() => setOpen((o) => !o)} aria-label={open ? "Collapse window" : "Expand window"} className="grid h-5 w-5 place-items-center border-2 border-t-ink bg-[#FFE62E] text-[11px] font-black leading-none text-black hover:brightness-110">{open ? "–" : "+"}</button>
          <span className="grid h-5 w-5 place-items-center border-2 border-t-ink bg-white text-[10px] font-black leading-none text-black" aria-hidden>□</span>
          <span className="grid h-5 w-5 place-items-center border-2 border-t-ink bg-[#FF3B3B] text-[11px] font-black leading-none text-white" aria-hidden>×</span>
        </div>
      </div>
      {open ? <div className={bodyClass}>{children}</div> : <p className="px-4 py-3 font-label text-xs">window minimized. click + to bring it back.</p>}
    </div>
  );
}
