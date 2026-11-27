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
