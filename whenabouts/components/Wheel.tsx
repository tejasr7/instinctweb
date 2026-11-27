"use client";
import { useEffect, useRef, useState } from "react";

type Cat = "music" | "food" | "arts" | "talks";
type Ev = { h: number; t: string; v: string; c: Cat; city: string };
export const catColor: Record<Cat, string> = { music: "#ff5a1f", food: "#f2b632", arts: "#7aa2ff", talks: "#5fd1a4" };
const evs: Ev[] = [
  { h: 7.5, t: "Dawn run club", v: "Embarcadero", c: "food", city: "San Francisco" },
  { h: 8.5, t: "Farmers market", v: "Ferry Building", c: "food", city: "San Francisco" },
  { h: 10, t: "Print fair", v: "Fort Mason", c: "arts", city: "San Francisco" },
  { h: 11.5, t: "Brunch pop-up", v: "Mission District", c: "food", city: "San Francisco" },
  { h: 12.5, t: "Founder lunch talk", v: "SoMa", c: "talks", city: "San Francisco" },
  { h: 14, t: "Gallery opening", v: "Minnesota Street", c: "arts", city: "San Francisco" },
  { h: 15.5, t: "Open studio", v: "Dogpatch", c: "arts", city: "San Francisco" },
  { h: 17, t: "Vinyl swap", v: "Haight St", c: "music", city: "San Francisco" },
  { h: 17.75, t: "Sunset DJ set", v: "Ocean Beach", c: "music", city: "San Francisco" },
  { h: 18.5, t: "Taco night market", v: "Fruitvale", c: "food", city: "Oakland" },
  { h: 19, t: "Poetry slam", v: "The Make-Out Room", c: "arts", city: "San Francisco" },
  { h: 19.5, t: "AI meetup", v: "Mission Bay", c: "talks", city: "San Francisco" },
  { h: 20, t: "Comedy night", v: "The Function SF", c: "arts", city: "San Francisco" },
  { h: 20.5, t: "Jazz quartet", v: "Black Cat", c: "music", city: "San Francisco" },
  { h: 21, t: "Indie show", v: "The Independent", c: "music", city: "San Francisco" },
  { h: 21.75, t: "Cocktail pop-up", v: "Hayes Valley", c: "food", city: "San Francisco" },
  { h: 22.5, t: "House night", v: "Public Works", c: "music", city: "San Francisco" },
  { h: 23.5, t: "Late-night ramen", v: "Japantown", c: "food", city: "San Francisco" },
  { h: 1, t: "After-hours techno", v: "Warehouse, Dogpatch", c: "music", city: "San Francisco" },
  { h: 3.5, t: "Bakery opens", v: "Noe Valley", c: "food", city: "San Francisco" },
];
const fmt = (h: number) => { const hh = Math.floor(h) % 24, m = Math.round((h - Math.floor(h)) * 60); const ap = hh >= 12 ? "PM" : "AM"; const h12 = hh % 12 || 12; return `${h12}:${String(m).padStart(2, "0")} ${ap}`; };
const ang = (h: number) => ((h / 24) * 360 + 180) % 360; // midnight at bottom, noon at top
const pt = (h: number, r: number) => { const a = (ang(h) - 90) * Math.PI / 180; return [300 + r * Math.cos(a), 300 + r * Math.sin(a)]; };
const filters: (Cat | "all")[] = ["all", "music", "food", "arts", "talks"];

export default function Wheel() {
  const [t, setT] = useState(19.2);
  const [f, setF] = useState<Cat | "all">("all");
  const hover = useRef(false); const reduce = useRef(false); const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) return;
    let raf = 0, last = performance.now();
    const loop = (n: number) => { const dt = (n - last) / 1000; last = n; if (!hover.current) setT((x) => (x + dt * 0.55) % 24); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }, []);
  const pool = evs.filter((e) => f === "all" || e.c === f);
  const next = [...pool].sort((a, b) => ((a.h - t + 24) % 24) - ((b.h - t + 24) % 24))[0];
  const move = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect(); const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const a = (Math.atan2(dy, dx) * 180) / Math.PI + 90; // 0 at top
    setT((((a - 180 + 360) % 360) / 360) * 24);
  };
  const [hx, hy] = pt(t, 262), [hx2, hy2] = pt(t, 150);
  const nightA = pt(20, 232), nightB = pt(6, 232);
  return (
    <div>
      <div className="relative mx-auto w-full max-w-[560px]" onPointerEnter={() => (hover.current = true)} onPointerLeave={() => (hover.current = false)} onPointerMove={move}>
        <svg ref={svg} viewBox="0 0 600 600" className="w-full touch-pan-y select-none" role="img" aria-label="A 24 hour dial of events, noon at the top">
          <circle cx="300" cy="300" r="292" fill="#0f1424" />
          <path d={`M ${nightA[0]} ${nightA[1]} A 232 232 0 0 1 ${nightB[0]} ${nightB[1]}`} fill="none" stroke="#1d2646" strokeWidth="52" />
          {Array.from({ length: 96 }).map((_, i) => { const h = i / 4, major = i % 4 === 0; const [x1, y1] = pt(h, major ? 262 : 266), [x2, y2] = pt(h, 272); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f3eee4" strokeOpacity={major ? 0.5 : 0.18} strokeWidth={major ? 1.5 : 1} />; })}
          {[0, 6, 12, 18].map((h) => { const [x, y] = pt(h, 238); return <text key={h} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill="#f3eee4" fillOpacity=".55" fontFamily="var(--font-serif)" fontStyle="italic" fontSize="22">{h === 0 ? "12am" : h === 12 ? "noon" : h === 6 ? "6am" : "6pm"}</text>; })}
          <circle cx="300" cy="300" r="150" fill="none" stroke="#f3eee4" strokeOpacity=".12" />
          {evs.map((e) => { const on = f === "all" || e.c === f; const [x, y] = pt(e.h, 198 + (e.h * 7 % 5) * 7); const sel = e === next; return (
            <g key={e.t} opacity={on ? 1 : 0.18}>
              {sel && <circle cx={x} cy={y} r="7" fill={catColor[e.c]} className="ping" />}
              <circle cx={x} cy={y} r={sel ? 9 : 5.5} fill={catColor[e.c]} stroke="#0f1424" strokeWidth="2" style={{ transition: "r .2s" }} />
            </g>); })}
          {next && (() => { const [x, y] = pt(next.h, 198 + (next.h * 7 % 5) * 7); return <line x1="300" y1="300" x2={x} y2={y} stroke={catColor[next.c]} strokeOpacity=".5" strokeDasharray="3 5" />; })()}
          <line x1={hx2} y1={hy2} x2={hx} y2={hy} stroke="#ff5a1f" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={hx} cy={hy} r="6" fill="#ff5a1f" />
          <circle cx="300" cy="300" r="4" fill="#f3eee4" />
        </svg>
        <div className="pointer-events-none absolute left-1/2 top-1/2 w-[46%] -translate-x-1/2 -translate-y-1/2 text-center text-cream">
          {next && (<>
            <div className="font-mono text-[11px] uppercase tracking-[.14em] text-cream/50">{fmt(next.h)} · {next.city}</div>
            <div className="serif mt-2 text-[1.7rem] leading-[1.05] sm:text-[2.1rem]">{next.t}</div>
            <div className="mt-2 flex items-center justify-center gap-2 text-[13px] text-cream/70"><i className="h-2 w-2 rounded-full" style={{ background: catColor[next.c] }} />{next.v}</div>
          </>)}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by category">
        {filters.map((k) => (<button key={k} onClick={() => setF(k)} aria-pressed={f === k} className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm capitalize transition ${f === k ? "border-ink bg-ink text-cream" : "border-ink/20 hover:border-ink"}`}>{k !== "all" && <i className="h-2 w-2 rounded-full" style={{ background: catColor[k] }} />}{k}</button>))}
      </div>
      <p className="mt-3 text-center font-mono text-[12px] text-mute">Move over the dial to scrub through the day.</p>
    </div>
  );
}
