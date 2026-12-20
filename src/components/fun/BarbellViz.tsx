import { motion, useReducedMotion } from "framer-motion";

export type Plate = { h: number; color: string; w?: number };

/** Barbell that does one rep each time `rep` changes (or loops forever). */
export function BarbellViz({ plates = [{ h: 112, color: "#FF3DA5", w: 16 }, { h: 84, color: "#2D3BFF", w: 12 }, { h: 58, color: "#17D17A", w: 10 }], loop = true, rep = 0 }: { plates?: Plate[]; loop?: boolean; rep?: number }) {
  const reduce = useReducedMotion();
  const side = (dir: 1 | -1) => {
    let x = dir === 1 ? 292 : 108;
    return plates.map((p, i) => {
      const w = p.w ?? 12; const rx = dir === 1 ? x : x - w; x += dir * (w + 2);
      return <rect key={i} x={rx} y={96 - p.h / 2} width={w} height={p.h} rx="3" fill={p.color} stroke="#0c0c14" strokeWidth="2.5" />;
    });
  };
  return (
    <svg viewBox="0 0 400 190" className="h-auto w-full" role="img" aria-label="Barbell animation">
      <rect x="0" y="170" width="400" height="5" rx="2.5" fill="#0c0c14" />
      <motion.g key={loop ? "loop" : rep} animate={reduce ? {} : { y: [0, -26, 0] }} transition={loop ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" } : { duration: 0.8, ease: "easeInOut" }}>
        <rect x="14" y="91" width="372" height="10" rx="5" fill="#9aa0b4" stroke="#0c0c14" strokeWidth="2.5" />
        <rect x="104" y="80" width="7" height="32" rx="2" fill="#0c0c14" />
        <rect x="289" y="80" width="7" height="32" rx="2" fill="#0c0c14" />
        {side(-1)}
        {side(1)}
      </motion.g>
    </svg>
  );
}
