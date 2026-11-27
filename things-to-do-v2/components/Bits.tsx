"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!; const show = () => el.classList.add("in");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { show(); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el); const fb = setTimeout(show, 5000);
    return () => { io.disconnect(); clearTimeout(fb); };
  }, []);
  return <div ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function Copy({ text, label = "Copy", dark = true, className = "" }: { text: string; label?: string; dark?: boolean; className?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard?.writeText(text); setOk(true); setTimeout(() => setOk(false), 1600); }}
      className={`inline-flex items-center gap-2 px-3 py-2 text-[13px] font-semibold transition ${dark ? "bg-white/10 text-[#dcdcd6] hover:bg-white/20" : "bg-panel hover:bg-panel2"} ${className}`}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ok ? <path d="m5 12 5 5 9-10" /> : <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></>}</svg>{ok ? "Copied" : label}
    </button>
  );
}

const qs = ["comedy in san francisco this weekend", "free jazz in new york tonight", "family friendly markets near oakland", "late night techno saturday"];
export function Typer() {
  const [i, setI] = useState(0); const [n, setN] = useState(0);
  useEffect(() => {
    const full = qs[i]; let t: ReturnType<typeof setTimeout>;
    if (n < full.length) t = setTimeout(() => setN(n + 1), 42);
    else t = setTimeout(() => { setN(0); setI((i + 1) % qs.length); }, 2200);
    return () => clearTimeout(t);
  }, [n, i]);
  return (<div className="flex items-center gap-3 bg-white px-4 py-4 font-mono text-[14px] shadow-[0_1px_0_rgba(0,0,0,.06)] sm:text-[15px]"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg><span className="caret min-h-[1.4em] flex-1 truncate">{qs[i].slice(0, n)}</span></div>);
}

const tabs: [string, string][] = [
  ["REST", `curl "https://api.thingstodoapi.com/v1/search?q=jazz+tonight" \\\n  -H "Authorization: Bearer $KEY"`],
  ["MCP", `claude mcp add --transport http thingstodo \\\n  https://api.thingstodoapi.com/mcp`],
  ["Python", `import requests\n\nr = requests.get(\n  "https://api.thingstodoapi.com/v1/search",\n  params={"q": "jazz tonight"},\n  headers={"Authorization": f"Bearer {KEY}"},\n)\nprint(r.json()["results"][0]["title"])`],
];
export function Tabs() {
  const [t, setT] = useState(0);
  return (
    <div className="bg-ink text-[#dcdcd6]">
      <div className="flex items-center justify-between border-b border-white/10 px-2 pr-3">
        <div className="flex">{tabs.map(([k], n) => (<button key={k} onClick={() => setT(n)} className={`px-4 py-3.5 font-mono text-[13px] transition ${n === t ? "text-white shadow-[inset_0_-2px_0_#ef302e]" : "text-white/50 hover:text-white"}`}>{k}</button>))}</div>
        <Copy text={tabs[t][1]} />
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:text-[14px]">{tabs[t][1]}</pre>
    </div>
  );
}

export function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null); const [v, setV] = useState(to);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current!; setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now();
      const tick = (t: number) => { const p = Math.min((t - t0) / 1500, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toLocaleString()}</span>;
}

const demo = [
  { q: "comedy in san francisco this weekend", r: [["POC Comedy Night", "The Function SF", "Fri 7:00 PM"], ["Mission Open Mic", "Cobb's Comedy Club", "Sat 8:30 PM"], ["Late Laughs", "Doc's Lab", "Sat 10:00 PM"]] },
  { q: "free jazz tonight near oakland", r: [["Quartet at the Alley", "Alley Bar, Uptown", "Tonight 8:00 PM"], ["Sunday Standards", "Lake Chalet", "Tonight 7:30 PM"], ["Trio and Tapas", "Cafe Van Kleef", "Tonight 9:15 PM"]] },
  { q: "street food markets this sunday", r: [["Fruitvale Night Market", "Fruitvale Plaza", "Sun 4:00 PM"], ["Ferry Plaza Market", "Ferry Building", "Sun 9:00 AM"], ["Dumpling Pop-up", "Outer Sunset", "Sun 12:00 PM"]] },
];
export function Ask() {
  const [i, setI] = useState(0); const [n, setN] = useState(0);
  useEffect(() => {
    const full = demo[i].q; let t: ReturnType<typeof setTimeout>;
    if (n < full.length) t = setTimeout(() => setN(n + 1), 40);
    else t = setTimeout(() => { setN(0); setI((k) => (k + 1) % demo.length); }, 4200);
    return () => clearTimeout(t);
  }, [n, i]);
  const done = n >= demo[i].q.length;
  return (
    <div>
      <div className="flex items-center gap-3 bg-white px-5 py-4 shadow-[0_18px_40px_-26px_rgba(0,0,0,.4)]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
        <span className="caret flex-1 truncate font-mono text-[14px] sm:text-[16px]">{demo[i].q.slice(0, n)}</span>
        <span className="font-mono text-[11px] text-mute">{done ? "84 ms" : ""}</span>
      </div>
      <ul className="mt-2 divide-y divide-ink/10" style={{ opacity: done ? 1 : 0, transform: done ? "none" : "translateY(8px)", transition: "opacity .5s, transform .5s", minHeight: 216 }}>
        {demo[i].r.map(([t, v, w]) => (
          <li key={t} className="flex items-center justify-between gap-4 py-5"><div><div className="text-[19px] font-semibold leading-tight tracking-[-0.02em] sm:text-xl">{t}</div><div className="mt-1 text-sm text-mute">{v}</div></div><div className="whitespace-nowrap font-mono text-[13px] text-ink/70">{w}</div></li>))}
      </ul>
    </div>
  );
}
