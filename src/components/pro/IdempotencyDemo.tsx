import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Line = { id: number; text: string; kind: "ok" | "dup" };

/** Small interactive demo of the idempotent write idea from the ingestion pipeline. */
export function IdempotencyDemo() {
  const [lines, setLines] = useState<Line[]>([]);
  const [stored, setStored] = useState(0);
  const last = useRef<string | null>(null);
  const seen = useRef(new Set<string>());
  const n = useRef(0);

  const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, "0"); };
  const push = (text: string, kind: Line["kind"]) => setLines((l) => [{ id: Date.now() + Math.random(), text, kind }, ...l].slice(0, 5));
  const send = (payload: string) => {
    const h = hash(payload);
    if (seen.current.has(h)) { push(`${h}  duplicate, skipped`, "dup"); return; }
    seen.current.add(h); setStored((s) => s + 1); last.current = payload; push(`${h}  written`, "ok");
  };

  return (
    <div className="rounded-lg border border-t-line bg-t-bg p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-label text-xs text-t-muted">Try it: idempotent writes</p>
        <p className="font-label text-xs">rows in database: <span className="font-semibold text-t-a">{stored}</span></p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={() => send(`record-${++n.current}`)} className="rounded-md bg-t-ink px-3.5 py-2 text-xs font-semibold text-t-bg transition hover:opacity-90">Send new record</button>
        <button onClick={() => last.current && send(last.current)} disabled={!last.current} className="rounded-md border border-t-line bg-t-surface px-3.5 py-2 text-xs font-semibold transition hover:border-t-ink disabled:opacity-40">Replay last record (retry)</button>
      </div>
      <ul className="mt-3 min-h-[118px] space-y-1 font-label text-[12px]" aria-live="polite">
        <AnimatePresence initial={false}>
          {lines.map((l) => (
            <motion.li key={l.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className={l.kind === "ok" ? "text-emerald-700" : "text-amber-700"}>sha256:{l.text}</motion.li>
          ))}
        </AnimatePresence>
        {lines.length === 0 && <li className="text-t-muted">Send a record, then replay it. The same bytes hash to the same key, so a retry never writes twice.</li>}
      </ul>
    </div>
  );
}
