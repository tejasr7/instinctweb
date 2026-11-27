"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { catColor } from "./Wheel";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!; const show = () => el.classList.add("in");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { show(); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); const fb = setTimeout(show, 5000);
    return () => { io.disconnect(); clearTimeout(fb); };
  }, []);
  return <div ref={ref} className={`rv ${className}`}>{children}</div>;
}

export function Copy({ text, label = "Copy", tone = "dark" }: { text: string; label?: string; tone?: "dark" | "light" }) {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard?.writeText(text); setOk(true); setTimeout(() => setOk(false), 1600); }}
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium transition ${tone === "dark" ? "bg-white/10 text-cream hover:bg-white/20" : "border border-ink/20 hover:bg-ink hover:text-cream"}`}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ok ? <path d="m5 12 5 5 9-10" /> : <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></>}</svg>{ok ? "Copied" : label}
    </button>
  );
}

type R = { title: string; venue: string; when: string; cat: "music" | "food" | "arts" | "talks"; price: string };
const asks: { q: string; r: R[] }[] = [
  { q: "comedy in san francisco this weekend", r: [
    { title: "POC Comedy Night", venue: "The Function SF", when: "Fri 7:00 PM", cat: "arts", price: "$18" },
    { title: "Mission Open Mic", venue: "Cobb's Comedy Club", when: "Sat 8:30 PM", cat: "arts", price: "Free" },
    { title: "Late Laughs", venue: "Doc's Lab", when: "Sat 10:00 PM", cat: "arts", price: "$12" } ] },
  { q: "free jazz tonight near oakland", r: [
    { title: "Quartet at the Alley", venue: "Alley Bar, Uptown", when: "Tonight 8:00 PM", cat: "music", price: "Free" },
    { title: "Sunday Standards", venue: "Lake Chalet", when: "Tonight 7:30 PM", cat: "music", price: "Free" },
    { title: "Trio and Tapas", venue: "Cafe Van Kleef", when: "Tonight 9:15 PM", cat: "music", price: "Free" } ] },
  { q: "street food markets this sunday", r: [
    { title: "Fruitvale Night Market", venue: "Fruitvale Plaza", when: "Sun 4:00 PM", cat: "food", price: "Free" },
    { title: "Ferry Plaza Market", venue: "Ferry Building", when: "Sun 9:00 AM", cat: "food", price: "Free" },
    { title: "Dumpling Pop-up", venue: "Outer Sunset", when: "Sun 12:00 PM", cat: "food", price: "$" } ] },
];
export function Ask() {
  const [i, setI] = useState(0); const [n, setN] = useState(0);
  useEffect(() => {
    const full = asks[i].q; let t: ReturnType<typeof setTimeout>;
    if (n < full.length) t = setTimeout(() => setN(n + 1), 38);
    else t = setTimeout(() => { setN(0); setI((i + 1) % asks.length); }, 3600);
    return () => clearTimeout(t);
  }, [n, i]);
  const done = n >= asks[i].q.length;
  return (
    <div>
      <div className="flex items-center gap-3 rounded-full bg-white px-5 py-4 font-mono text-[14px] shadow-[0_1px_0_rgba(0,0,0,.08)] sm:text-[15px]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
        <span className="caret flex-1 truncate">{asks[i].q.slice(0, n)}</span>
        <span className="hidden rounded-full bg-cream2 px-3 py-1 text-[11px] text-mute sm:block">{done ? "84 ms" : "typing"}</span>
      </div>
      <div className="mt-5 grid gap-3" style={{ opacity: done ? 1 : 0.35, transition: "opacity .5s" }}>
        {asks[i].r.map((x) => (
          <div key={x.title} className="ticket flex items-stretch overflow-hidden shadow-[0_1px_0_rgba(0,0,0,.05)]" style={{ ["--tb" as string]: "#e9e2d4" }}>
            <div className="w-2 flex-none" style={{ background: catColor[x.cat] }} />
            <div className="flex flex-1 items-center justify-between gap-4 px-5 py-4">
              <div><div className="serif text-2xl leading-tight">{x.title}</div><div className="mt-1 text-sm text-mute">{x.venue}</div></div>
              <div className="text-right"><div className="font-mono text-[13px]">{x.when}</div><div className="mt-1 text-sm font-medium">{x.price}</div></div>
            </div>
          </div>))}
      </div>
    </div>
  );
}

const tabs: [string, string][] = [
  ["REST", `curl "https://api.whenabouts.dev/v1/search" \\\n  -G --data-urlencode "q=jazz tonight" \\\n  -H "Authorization: Bearer $KEY"`],
  ["MCP", `claude mcp add --transport http whenabouts \\\n  https://api.whenabouts.dev/mcp`],
  ["Python", `from whenabouts import Client\n\nwa = Client(key=KEY)\nfor e in wa.search("jazz tonight", near="oakland"):\n    print(e.starts_at, e.title, e.venue.name)`],
  ["JavaScript", `import { Whenabouts } from "whenabouts";\n\nconst wa = new Whenabouts({ key: process.env.KEY });\nconst { results } = await wa.search("jazz tonight");\nconsole.log(results[0].title);`],
];
export function Tabs() {
  const [t, setT] = useState(0);
  return (
    <div className="overflow-hidden rounded-2xl bg-night text-cream">
      <div className="flex items-center justify-between border-b border-white/10 pl-2 pr-3">
        <div className="flex overflow-x-auto">{tabs.map(([k], n) => (<button key={k} onClick={() => setT(n)} className={`px-4 py-3.5 font-mono text-[13px] transition ${n === t ? "text-white shadow-[inset_0_-2px_0_#ff5a1f]" : "text-white/45 hover:text-white"}`}>{k}</button>))}</div>
        <Copy text={tabs[t][1]} />
      </div>
      <pre className="min-h-[170px] overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:text-[14px]">{tabs[t][1]}</pre>
    </div>
  );
}
