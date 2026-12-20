const COLORS = ["#FF3DA5", "#2D3BFF", "#17D17A", "#FFE62E", "#FF7A1A", "#9B5CFF", "#00D1FF"];

/** Every playful interaction adds to the hype meter. */
export const bumpHype = (n = 3) => window.dispatchEvent(new CustomEvent("hype", { detail: n }));

export function confetti(x = window.innerWidth / 2, y = window.innerHeight / 2, count = 80) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < count; i++) {
    const d = document.createElement("div");
    const s = 6 + Math.random() * 8;
    Object.assign(d.style, { position: "fixed", left: `${x}px`, top: `${y}px`, width: `${s}px`, height: `${s * (Math.random() > 0.5 ? 1 : 0.4)}px`, background: COLORS[i % COLORS.length], border: "1.5px solid #0c0c14", zIndex: "9999", pointerEvents: "none", borderRadius: Math.random() > 0.7 ? "50%" : "2px" });
    document.body.appendChild(d);
    const a = Math.random() * Math.PI * 2; const v = 150 + Math.random() * 380;
    d.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: `translate(${Math.cos(a) * v}px, ${Math.sin(a) * v + 260}px) rotate(${Math.random() * 900}deg)`, opacity: 0 }], { duration: 1100 + Math.random() * 700, easing: "cubic-bezier(.15,.7,.3,1)" }).onfinish = () => d.remove();
  }
}
