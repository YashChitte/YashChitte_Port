import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ModeSwitch } from "@/components/shared/ModeSwitch";
import portrait from "@/assets/yash-portrait.jpg";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function ProNav() {
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <header className="sticky top-0 z-50 border-b border-t-line bg-t-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3 text-left">
          <img src={portrait} alt="" className="h-9 w-9 rounded-full object-cover object-[50%_22%]" />
          <span className="leading-tight">
            <span className="block text-[15px] font-semibold">Yash Chitte</span>
            <span className="hidden text-xs text-t-muted sm:block">Software and AI Engineer</span>
          </span>
        </button>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Sections">
          {links.map((l) => (
            <button key={l.id} onClick={() => go(l.id)} className={`relative py-1 text-sm font-medium transition-colors ${active === l.id ? "text-t-ink" : "text-t-muted hover:text-t-ink"}`}>
              {l.label}
              {active === l.id && <motion.span layoutId="pro-underline" className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-t-a" />}
            </button>
          ))}
        </nav>
        <ModeSwitch current="pro" />
      </div>
      <motion.div className="h-[2px] origin-left bg-t-a" style={{ scaleX: progress }} />
    </header>
  );
}
