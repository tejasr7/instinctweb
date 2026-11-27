"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion, type Variants } from "motion/react";
import Lenis from "lenis";

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}>{children}</motion.div>
  );
}

export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
export const item: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } } };
export const Stagger = ({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "ul" }) => {
  const M = motion[as];
  return <M className={className} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>{children}</M>;
};
export const StaggerItem = ({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" }) => {
  const M = motion[as];
  return <M className={className} variants={item}>{children}</M>;
};

export function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null); const inView = useInView(ref, { once: true }); const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.2, 0.8, 0.2, 1], onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v).toLocaleString(); } });
    return () => c.stop();
  }, [inView, to, reduce]);
  return <span ref={ref}>{to.toLocaleString()}</span>;
}

export function Bar({ pct, hot }: { pct: number; hot?: boolean }) {
  return (
    <span className="block h-4 bg-white/10">
      <motion.span className={`block h-full origin-left ${hot ? "bg-red" : "bg-bg/80"}`} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
        viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }} style={{ width: `${pct}%` }} />
    </span>
  );
}

export function SmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const l = new Lenis({ lerp: 0.1 }); let id = 0;
    const raf = (t: number) => { l.raf(t); id = requestAnimationFrame(raf); }; id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, [reduce]);
  return null;
}
