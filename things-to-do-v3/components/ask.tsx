"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";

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
      <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_18px_40px_-26px_rgba(0,0,0,.4)]">
        <Search className="size-[18px]" />
        <span className="flex-1 truncate font-mono text-[14px] after:ml-0.5 after:inline-block after:h-[1.1em] after:w-[.55ch] after:translate-y-[.15em] after:animate-pulse after:bg-red sm:text-[16px]">{demo[i].q.slice(0, n)}</span>
        <span className="font-mono text-[11px] text-mute">{done ? "84 ms" : ""}</span>
      </div>
      <ul className="mt-2 min-h-[216px] divide-y divide-ink/10">
        <AnimatePresence mode="wait">
          {done && demo[i].r.map(([t, v, w], k) => (
            <motion.li key={`${i}-${t}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: k * 0.09, duration: 0.45 }}
              className="flex items-center justify-between gap-4 py-5">
              <div><div className="text-[19px] font-semibold leading-tight tracking-[-0.02em] sm:text-xl">{t}</div><div className="mt-1 text-sm text-mute">{v}</div></div>
              <div className="whitespace-nowrap font-mono text-[13px] text-ink/70">{w}</div>
            </motion.li>))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
