"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const show = () => el.classList.add("in");
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.95) { const id = setTimeout(show, 30); return () => clearTimeout(id); }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { show(); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el); const fb = setTimeout(show, 6000); return () => { io.disconnect(); clearTimeout(fb); };
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ ["--d" as string]: `${delay}ms` }}>{children}</div>;
}

export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}
      onMouseMove={(e) => { const r = ref.current!.getBoundingClientRect(); ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`); ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`); }}>
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 hover:opacity-100" style={{ background: "radial-gradient(360px circle at var(--x,50%) var(--y,50%), rgba(139,123,255,.16), transparent 70%)" }} />
      {children}
    </div>
  );
}

export function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => { const p = Math.min((t - t0) / 1400, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}

const tabs = [
  { k: "Overview", title: "Everything in one calm view", rows: [["Deploys today", "24", "+6"], ["Median review time", "38m", "-52%"], ["Open incidents", "0", "ok"]], bars: [30, 44, 38, 62, 52, 78, 70, 92, 84, 100] },
  { k: "Reviews", title: "Reviews that never wait", rows: [["Awaiting you", "3", "now"], ["Auto-approved", "41", "+12"], ["Avg. comments", "2.1", "-30%"]], bars: [90, 72, 80, 55, 60, 42, 46, 34, 38, 28] },
  { k: "Releases", title: "Ship on a schedule or on demand", rows: [["Next release", "Tue 10:00", "ready"], ["Rollbacks (30d)", "0", "ok"], ["Change failure", "1.2%", "-0.8"]], bars: [20, 35, 30, 50, 66, 60, 80, 76, 94, 100] },
];
export function ProductTabs() {
  const [i, setI] = useState(0); const t = tabs[i];
  return (
    <div className="card overflow-hidden shadow-[0_40px_120px_-30px_rgba(124,108,255,.45)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <div className="ml-4 flex gap-1 rounded-lg bg-white/5 p-1 text-xs">
          {tabs.map((x, n) => (<button key={x.k} onClick={() => setI(n)} className={`rounded-md px-3 py-1.5 transition ${n === i ? "bg-white/15 text-white" : "text-white/55 hover:text-white"}`}>{x.k}</button>))}
        </div>
      </div>
      <div className="grid gap-6 p-5 md:grid-cols-[1fr_1.4fr] md:p-8">
        <div>
          <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{t.title}</h3>
          <div className="mt-6 space-y-3">
            {t.rows.map((r) => (
              <div key={r[0] + i} className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[.03] px-4 py-3 text-sm">
                <span className="text-white/60">{r[0]}</span>
                <span className="flex items-center gap-3"><b className="font-mono text-base">{r[1]}</b><span className="rounded-full bg-emerald-400/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">{r[2]}</span></span>
              </div>))}
          </div>
        </div>
        <div className="flex h-56 items-end gap-2 rounded-xl border border-white/8 bg-black/30 p-4 md:h-auto md:min-h-[260px]">
          {t.bars.map((h, n) => (<div key={`${i}-${n}`} className="flex-1 origin-bottom rounded-t-md bg-gradient-to-t from-[#6d5cf5] to-[#4cc9f0]" style={{ height: `${h}%`, animation: `bar .7s ${n * 50}ms cubic-bezier(.2,.8,.2,1) both` }} />))}
        </div>
      </div>
    </div>
  );
}

export function Pricing() {
  const [yearly, setYearly] = useState(true);
  const plans = [
    { n: "Starter", p: 0, d: "For side projects and solo builders.", f: ["Up to 3 projects", "Community support", "Basic analytics"] },
    { n: "Team", p: 24, d: "For teams that ship every day.", f: ["Unlimited projects", "Priority support", "Advanced analytics", "SSO"], hot: true },
    { n: "Scale", p: 79, d: "For orgs with serious needs.", f: ["Everything in Team", "Audit logs", "99.99% SLA", "Dedicated manager"] },
  ];
  return (
    <div>
      <div className="mx-auto mb-10 flex w-fit items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-sm">
        <button onClick={() => setYearly(false)} className={`rounded-full px-4 py-1.5 transition ${!yearly ? "bg-white text-black" : "text-white/60"}`}>Monthly</button>
        <button onClick={() => setYearly(true)} className={`rounded-full px-4 py-1.5 transition ${yearly ? "bg-white text-black" : "text-white/60"}`}>Yearly <span className="text-emerald-500">-20%</span></button>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {plans.map((p) => (
          <div key={p.n} className={`card relative p-7 ${p.hot ? "border-[#8b7bff]/70 shadow-[0_0_80px_-20px_rgba(124,108,255,.7)]" : ""}`}>
            {p.hot && <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-[#8b7bff] to-[#4cc9f0] px-3 py-1 text-[11px] font-semibold text-black">Most popular</span>}
            <div className="text-sm text-white/60">{p.n}</div>
            <div className="mt-3 flex items-end gap-1"><span className="text-5xl font-semibold tracking-tight">${yearly ? Math.round(p.p * 0.8) : p.p}</span><span className="pb-2 text-sm text-white/50">/ seat / mo</span></div>
            <p className="mt-3 text-sm text-white/60">{p.d}</p>
            <a href="#" className={`btn mt-6 w-full ${p.hot ? "btn-primary" : "btn-ghost"}`}>{p.p ? "Start free trial" : "Get started"}</a>
            <ul className="mt-6 space-y-3 text-sm text-white/75">{p.f.map((x) => (<li key={x} className="flex gap-2"><span className="text-[#7cf2c4]">&#10003;</span>{x}</li>))}</ul>
          </div>))}
      </div>
    </div>
  );
}
