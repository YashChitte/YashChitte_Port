import { useEffect } from "react";

const COLORS = ["#FF3DA5", "#2D3BFF", "#17D17A", "#FF7A1A", "#9B5CFF", "#0c0c14"];

/** Star trail that follows the mouse. Off for touch devices and reduced motion. */
export function SparkleTrail() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let last = 0;
    const move = (e: PointerEvent) => {
      const now = performance.now(); if (now - last < 45) return; last = now;
      const s = document.createElement("span"); s.textContent = "★";
      Object.assign(s.style, { position: "fixed", left: `${e.clientX}px`, top: `${e.clientY}px`, color: COLORS[Math.floor(Math.random() * COLORS.length)], fontSize: `${10 + Math.random() * 14}px`, pointerEvents: "none", zIndex: "9998", textShadow: "1px 1px 0 #fff" });
      document.body.appendChild(s);
      s.animate([{ transform: "translate(-50%,-50%) scale(1) rotate(0)", opacity: 1 }, { transform: `translate(${(Math.random() - 0.5) * 50 - 50}%, ${40 + Math.random() * 80}px) scale(0.2) rotate(${Math.random() * 360}deg)`, opacity: 0 }], { duration: 750, easing: "ease-out" }).onfinish = () => s.remove();
    };
    window.addEventListener("pointermove", move); return () => window.removeEventListener("pointermove", move);
  }, []);
  return null;
}
