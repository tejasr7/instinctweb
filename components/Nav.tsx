"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

const I = (d: string) => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>);
const ic = {
  stack: I("M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5M3 17.5l9 5 9-5"),
  review: I("M4 5h16v11H9l-5 4V5ZM8 9h8M8 12h5"),
  merge: I("M6 4v10a4 4 0 0 0 4 4h8M6 4a2 2 0 1 0 0 .01M18 18a2 2 0 1 0 0 .01M14 14l4 4-4 4"),
  chart: I("M4 20V10M10 20V4M16 20v-8M22 20H2"),
  shield: I("M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z"),
  book: I("M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5ZM8 7h7"),
  code: I("m8 8-4 4 4 4M16 8l4 4-4 4M13 6l-2 12"),
  users: I("M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM21 20v-1a4 4 0 0 0-3-3.9M16 4.1a3.5 3.5 0 0 1 0 6.8"),
  rocket: I("M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2M14 4c4-1 7-1 7-1s0 3-1 7l-6 6-6-6 6-6ZM9 15l-3-3"),
  doc: I("M7 3h8l4 4v14H7V3ZM15 3v4h4M10 12h6M10 16h6"),
  pen: I("M4 20l4-1L19 8l-3-3L5 16l-1 4ZM14 7l3 3"),
};
type Item = { t: string; d: string; i: keyof typeof ic };
const menus: { k: string; cols: { h: string; items: Item[] }[]; foot?: [string, string] }[] = [
  { k: "Product", cols: [
    { h: "Workflow", items: [
      { t: "Stacked changes", d: "Small PRs that build on each other", i: "stack" },
      { t: "Code review", d: "Fast, focused review on every PR", i: "review" },
      { t: "Merge queue", d: "Land whole stacks, keep main green", i: "merge" } ] },
    { h: "Platform", items: [
      { t: "Insights", d: "See where time goes, commit to merge", i: "chart" },
      { t: "Security", d: "SSO, audit logs, encryption", i: "shield" },
      { t: "CLI and API", d: "Script anything, from your terminal", i: "code" } ] } ], foot: ["Changelog", "See what shipped this week"] },
  { k: "Solutions", cols: [
    { h: "By team", items: [
      { t: "Startups", d: "Move fast without breaking main", i: "rocket" },
      { t: "Enterprise", d: "Scale review across hundreds of devs", i: "users" } ] } ] },
  { k: "Resources", cols: [
    { h: "Learn", items: [
      { t: "Documentation", d: "Guides, references and recipes", i: "book" },
      { t: "Blog", d: "Notes on shipping software", i: "pen" },
      { t: "Guides", d: "Practical playbooks for teams", i: "doc" } ] } ] },
];

function Menu({ m, open, setOpen }: { m: (typeof menus)[number]; open: boolean; setOpen: (k: string | null) => void }) {
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const on = () => { if (t.current) clearTimeout(t.current); setOpen(m.k); };
  const off = () => { t.current = setTimeout(() => setOpen(null), 120); };
  return (
    <div className={`relative ${open ? "menu-open" : ""}`} onMouseEnter={on} onMouseLeave={off}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null); }}>
      <button className="navlink" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(open ? null : m.k)}>
        {m.k}<svg className="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <div className="menu-panel absolute left-0 top-full pt-2">
        <div className="rounded-2xl border border-line bg-white p-2 shadow-[0_18px_50px_-18px_rgba(0,0,0,.25)]">
          <div className="flex gap-1">
            {m.cols.map((c) => (
              <div key={c.h} className="w-[290px] p-1">
                <div className="px-2.5 pb-1 pt-1.5 text-[11px] font-medium uppercase tracking-[.08em] text-mute">{c.h}</div>
                {c.items.map((it) => (
                  <a key={it.t} href="#" className="mi"><span className="mi-ic">{ic[it.i]}</span>
                    <span><span className="block text-sm font-medium leading-5">{it.t}</span><span className="block text-[13px] leading-5 text-mute">{it.d}</span></span></a>))}
              </div>))}
          </div>
          {m.foot && (<a href="#" className="mt-1 flex items-center justify-between rounded-xl bg-[#f5f3ee] px-4 py-3 text-sm hover:bg-[#efece5]"><span><b className="font-medium">{m.foot[0]}</b> <span className="text-mute">{m.foot[1]}</span></span><span>&rarr;</span></a>)}
        </div>
      </div>
    </div>
  );
}

export function Logo() {
  return (<a href="#" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.02em]" aria-label="Northwind home">
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><rect x="1" y="1" width="24" height="24" rx="7" fill="#121212" /><path d="M6.5 15.5 13 19l6.5-3.5M6.5 11.5 13 15l6.5-3.5L13 8l-6.5 3.5Z" stroke="#fbfaf8" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" /></svg>Northwind</a>);
}

export function Nav() {
  const [open, setOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mob, setMob] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8); f();
    window.addEventListener("scroll", f, { passive: true });
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMob(false); } };
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("scroll", f); window.removeEventListener("keydown", k); };
  }, []);
  useEffect(() => { document.body.style.overflow = mob ? "hidden" : ""; }, [mob]);
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a href="#pricing" className="hidden items-center justify-center gap-2 bg-ink px-4 py-2 text-[13px] text-[#fbfaf8] sm:flex">
        <span className="rounded bg-white/15 px-1.5 py-px text-[11px] font-medium">New</span>Filler: stack-aware merge queue is out of beta <span aria-hidden>&rarr;</span></a>
      <div className={`border-b transition-colors duration-200 ${scrolled || mob ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent bg-transparent"}`}>
        <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5" aria-label="Main">
          <div className="flex items-center gap-8">
            <Logo />
            <div className="hidden items-center gap-0.5 lg:flex">
              {menus.map((m) => (<Menu key={m.k} m={m} open={open === m.k} setOpen={setOpen} />))}
              <a href="#pricing" className="navlink">Pricing</a>
              <a href="#" className="navlink">Docs</a>
            </div>
          </div>
          <div className="hidden items-center gap-2 lg:flex">
            <a href="#" className="navlink">Log in</a>
            <a href="#" className="btn btn-dark">Get started <span className="arr">&rarr;</span></a>
          </div>
          <button className="grid h-10 w-10 place-items-center rounded-lg hover:bg-black/5 lg:hidden" aria-label="Menu" aria-expanded={mob} onClick={() => setMob(!mob)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">{mob ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
          </button>
        </nav>
      </div>
      {mob && (
        <div className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-bg px-5 pb-10 pt-2 lg:hidden">
          {menus.map((m) => (
            <details key={m.k} className="border-b border-line"><summary className="flex items-center justify-between py-4 text-lg font-medium">{m.k}<span className="plus text-2xl font-light text-mute transition-transform">+</span></summary>
              <div className="pb-3">{m.cols.flatMap((c) => c.items).map((it) => (<a key={it.t} href="#" className="mi"><span className="mi-ic">{ic[it.i]}</span><span><span className="block text-sm font-medium">{it.t}</span><span className="block text-[13px] text-mute">{it.d}</span></span></a>))}</div></details>))}
          <a href="#pricing" onClick={() => setMob(false)} className="block border-b border-line py-4 text-lg font-medium">Pricing</a>
          <a href="#" className="block border-b border-line py-4 text-lg font-medium">Docs</a>
          <div className="mt-6 grid gap-3"><a href="#" className="btn btn-line !h-12">Log in</a><a href="#" className="btn btn-dark !h-12">Get started</a></div>
        </div>)}
    </header>
  );
}

export function Row({ children }: { children: ReactNode }) { return <>{children}</>; }
