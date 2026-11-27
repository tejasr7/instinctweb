"use client";
import { useEffect, useState } from "react";

export function Copy({ text, label = "Copy" }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard?.writeText(text); setOk(true); setTimeout(() => setOk(false), 1600); }}
      className="rounded-full bg-white/10 px-3.5 py-2 text-[13px] font-medium text-cream transition hover:bg-white/20">{ok ? "Copied" : label}</button>
  );
}

type R = { title: string; venue: string; when: string; c: string };
const asks: { q: string; r: R[] }[] = [
  { q: "comedy in san francisco this weekend", r: [
    { title: "POC Comedy Night", venue: "The Function SF", when: "Fri 7:00 PM", c: "#7aa2ff" },
    { title: "Mission Open Mic", venue: "Cobb's Comedy Club", when: "Sat 8:30 PM", c: "#7aa2ff" },
    { title: "Late Laughs", venue: "Doc's Lab", when: "Sat 10:00 PM", c: "#7aa2ff" } ] },
  { q: "free jazz tonight near oakland", r: [
    { title: "Quartet at the Alley", venue: "Alley Bar, Uptown", when: "Tonight 8:00 PM", c: "#ff5a1f" },
    { title: "Sunday Standards", venue: "Lake Chalet", when: "Tonight 7:30 PM", c: "#ff5a1f" },
    { title: "Trio and Tapas", venue: "Cafe Van Kleef", when: "Tonight 9:15 PM", c: "#ff5a1f" } ] },
  { q: "street food markets this sunday", r: [
    { title: "Fruitvale Night Market", venue: "Fruitvale Plaza", when: "Sun 4:00 PM", c: "#f2b632" },
    { title: "Ferry Plaza Market", venue: "Ferry Building", when: "Sun 9:00 AM", c: "#f2b632" },
    { title: "Dumpling Pop-up", venue: "Outer Sunset", when: "Sun 12:00 PM", c: "#f2b632" } ] },
];
export function Ask() {
  const [i, setI] = useState(0); const [n, setN] = useState(0);
  useEffect(() => {
    const full = asks[i].q; let t: ReturnType<typeof setTimeout>;
    if (n < full.length) t = setTimeout(() => setN(n + 1), 40);
    else t = setTimeout(() => { setN(0); setI((k) => (k + 1) % asks.length); }, 4200);
    return () => clearTimeout(t);
  }, [n, i]);
  const done = n >= asks[i].q.length;
  return (
    <div>
      <div className="flex items-center gap-4 rounded-full bg-white px-6 py-5 shadow-[0_20px_50px_-25px_rgba(18,22,36,.35)]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
        <span className="caret flex-1 truncate font-mono text-[15px] sm:text-[17px]">{asks[i].q.slice(0, n)}</span>
      </div>
      <ul className="mt-4 divide-y divide-ink/10 px-2" style={{ opacity: done ? 1 : 0, transform: done ? "none" : "translateY(8px)", transition: "opacity .5s, transform .5s", minHeight: 210 }}>
        {asks[i].r.map((x) => (
          <li key={x.title} className="flex items-center justify-between gap-4 py-5">
            <div className="flex items-center gap-4"><i className="h-2.5 w-2.5 flex-none rounded-full" style={{ background: x.c }} /><div><div className="serif text-[1.7rem] leading-none sm:text-3xl">{x.title}</div><div className="mt-1.5 text-sm text-mute">{x.venue}</div></div></div>
            <div className="text-right font-mono text-[13px] text-ink/70">{x.when}</div>
          </li>))}
      </ul>
    </div>
  );
}
