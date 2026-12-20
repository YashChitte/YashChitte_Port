import { Link } from "react-router-dom";

/** Switches between the two sides of the site. */
export function ModeSwitch({ current, className = "" }: { current: "pro" | "fun"; className?: string }) {
  const base = "px-3.5 py-1.5 text-[13px] font-semibold transition-colors";
  if (current === "pro") {
    return (
      <div className={`inline-flex rounded-full border border-t-line bg-t-surface p-0.5 ${className}`} role="group" aria-label="Choose a side of the site">
        <span className={`${base} rounded-full bg-t-ink text-t-bg`} aria-current="page">Professional</span>
        <Link to="/fun" className={`${base} rounded-full text-t-muted hover:text-t-ink`}>After hours</Link>
      </div>
    );
  }
  return (
    <div className={`brutal-sm inline-flex overflow-hidden whitespace-nowrap rounded-full bg-white font-fun text-[9px] font-bold uppercase sm:text-[11px] ${className}`} role="group" aria-label="Choose a side of the site">
      <Link to="/" className="px-3.5 py-2 hover:bg-t-ink hover:text-white">Professional</Link>
      <span className="bg-t-ink px-3.5 py-2 text-white" aria-current="page">After hours</span>
    </div>
  );
}
