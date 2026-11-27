import Motion from "@/components/Motion";
import { copy } from "@/components/copy";

const slabs = [
  { n: 479, t: "Add retry to sender", hot: false },
  { n: 480, t: "Cap retries on 4xx", hot: false },
  { n: 481, t: "Log delivery attempts", hot: false },
  { n: 482, t: "Webhook docs", hot: false },
  { n: 483, t: "Ship v2 endpoint", hot: true },
];

function Arrow({ c = "currentColor" }: { c?: string }) {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h9m0 0L8 4m4 4l-4 4" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function Page() {
  return (
    <Motion>
      <div data-cursor className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-3 w-3 rounded-full bg-white mix-blend-difference [@media(pointer:fine)]:block" />

      {/* NAV */}
      <header data-nav className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-5 text-white md:px-10">
          <a href="#" className="serif text-3xl leading-none">{copy.name}</a>
          <nav className="hidden items-center gap-9 text-sm md:flex">
            <a href="#process">Process</a><a href="#features">Features</a><a href="#results">Results</a>
          </nav>
          <a href="#cta" className="rounded-full border border-white px-4 py-2 text-sm">Get started</a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden px-5 pb-24 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <p data-hero className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.2em]"><span className="h-2 w-2 rounded-full bg-vm" />{copy.tag}</p>
            <h1 className="serif text-[22vw] leading-[.82] sm:text-[17vw] lg:text-[11.5vw] xl:text-[10.5rem]">
              <span className="line-mask"><span data-line>{copy.headline[0]}</span></span>
              <span className="line-mask"><span data-line className="italic text-vm">{copy.headline[1]}</span></span>
            </h1>
            <p data-hero className="mt-10 max-w-md text-lg leading-snug text-ink/70">{copy.sub}</p>
            <div data-hero className="mt-10 flex flex-wrap gap-3">
              <a data-magnet href="#cta" className="ink-btn">Start free <Arrow /></a>
              <a data-magnet href="#process" className="line-btn">See how it works</a>
            </div>
          </div>

          <div className="relative mx-auto h-[420px] w-full max-w-[560px] md:h-[560px]" style={{ perspective: 1800 }}>
            <div data-stack className="stack3d absolute inset-0 origin-center scale-[.72] sm:scale-100">
              {slabs.map((s, i) => (
                <div key={s.n} data-slab className={`slab ${s.hot ? "hot" : ""}`} style={{ transform: `translateZ(${i * 26}px)` }}>
                  <div className="flex items-center justify-between"><span className="opacity-60">#{s.n}</span><span className={s.hot ? "text-white" : "text-vm"}>{s.hot ? "ready to merge" : "approved"}</span></div>
                  <p className="serif mt-3 text-2xl leading-none" style={{ fontFamily: "var(--font-serif)" }}>{s.t}</p>
                  <div className="mt-4 space-y-1.5 opacity-80">
                    <p className="truncate">+ const res = await send(payload)</p>
                    <p className="truncate opacity-60">- await send(payload)</p>
                    <p className="truncate">+ log.info(&quot;delivery&quot;, res.status)</p>
                  </div>
                </div>
              ))}
            </div>
            <svg data-badge className="spin absolute -left-2 bottom-2 hidden h-28 w-28 md:block" viewBox="0 0 120 120">
              <defs><path id="c" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <text fontSize="11.5" fontFamily="var(--font-geist-mono)" letterSpacing="3.2" fill="#0e0e0c"><textPath href="#c">SCROLL TO SPLIT THE STACK • SCROLL •</textPath></text>
            </svg>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="overflow-hidden border-y border-ink py-5">
        <div className="marquee serif flex w-max items-center gap-10 whitespace-nowrap pr-10 text-5xl md:text-7xl">
          {[...copy.marquee, ...copy.marquee, ...copy.marquee, ...copy.marquee].map((w, i) => (
            <span key={i} className="flex items-center gap-10"><span className={i % 2 ? "italic text-vm" : ""}>{w}</span><span className="text-2xl">✦</span></span>
          ))}
        </div>
      </section>

      {/* STATEMENT */}
      <section className="mx-auto max-w-[1200px] px-5 py-28 md:px-10 md:py-44">
        <p className="mb-8 font-mono text-[11px] uppercase tracking-[.2em]">(Our belief)</p>
        <p data-scrub className="serif text-[2.6rem] leading-[1.02] sm:text-6xl md:text-[5.5rem]">
          {copy.statement.map(([w, hl], i) => <span key={i} data-w className={`inline-block ${hl ? "italic" : ""}`} data-hl={hl ? "1" : ""}>{w}&nbsp;</span>)}
        </p>
      </section>

      {/* PROCESS: dark, pinned horizontal */}
      <section id="process" data-process className="relative overflow-hidden rounded-t-[2.5rem] bg-ink text-paper md:rounded-t-[4rem]">
        <div className="flex h-screen flex-col justify-center">
          <div className="mx-auto mb-6 flex w-full max-w-[1400px] items-end justify-between px-5 md:mb-10 md:px-10">
            <p className="font-mono text-[11px] uppercase tracking-[.2em] text-paper/60">(Process)</p>
            <p className="font-mono text-[11px] uppercase tracking-[.2em] text-paper/60"><span data-pcount>01</span> / 03</p>
          </div>
          <div data-track className="flex w-max">
            {copy.chapters.map((c, i) => (
              <div key={c.n} data-panel className="flex h-[68vh] w-screen shrink-0 flex-col justify-between px-5 md:grid md:grid-cols-2 md:items-center md:gap-10 md:px-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]">
                <div>
                  <p className="outline-num serif text-[7rem] leading-[.8] md:text-[16rem]">{c.n}</p>
                  <h2 className="serif mt-2 text-[4.5rem] leading-[.9] md:text-[9rem]">{c.title}<span className="text-vm">.</span></h2>
                  <p className="mt-4 max-w-md text-base text-paper/60 md:text-lg">{c.body}</p>
                </div>
                <div data-vis={i} className="relative h-40 md:h-[420px]">
                  {i === 0 && (
                    <div className="absolute inset-0 flex flex-col justify-center gap-3">
                      {[88, 72, 56, 40].map((w, k) => (
                        <div key={k} data-bar className={`h-10 rounded-full border border-paper/40 md:h-16 ${k === 3 ? "bg-vm border-vm" : ""}`} style={{ width: `${w}%`, marginLeft: `${(3 - k) * 4}%` }} />
                      ))}
                    </div>
                  )}
                  {i === 1 && (
                    <div className="absolute inset-0 flex flex-col justify-center gap-3 md:gap-5">
                      {["Limit retries to 5xx.", "Nice, add a test?", "Approved. Ship it."].map((t, k) => (
                        <div key={t} data-bar className={`w-fit max-w-[90%] rounded-2xl px-4 py-3 text-sm md:px-6 md:py-5 md:text-xl ${k === 2 ? "ml-auto bg-vm text-white" : "border border-paper/30"}`} style={{ marginLeft: k === 1 ? "12%" : undefined }}>{t}</div>
                      ))}
                    </div>
                  )}
                  {i === 2 && (
                    <div className="absolute inset-0 grid place-items-center">
                      <div className="relative grid h-36 w-36 place-items-center rounded-full border border-paper/30 md:h-80 md:w-80">
                        <div data-bar className="absolute inset-3 rounded-full bg-vm md:inset-6" />
                        <svg data-bar className="relative h-14 w-14 md:h-32 md:w-32" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES INDEX */}
      <section id="features" className="bg-ink px-5 pb-32 pt-24 text-paper md:px-10 md:pb-44">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-[1.3fr_.7fr]">
          <div>
            <p className="mb-8 font-mono text-[11px] uppercase tracking-[.2em] text-paper/60">(Features)</p>
            <ul className="border-t border-paper/20">
              {copy.features.map((f, i) => (
                <li key={f.t} data-row data-i={`0${i + 1}`} data-d={f.d} data-tag={f.tag} className="group cursor-pointer border-b border-paper/20 py-5 md:py-7">
                  <div className="flex items-baseline justify-between gap-6">
                    <h3 className="serif text-4xl leading-none transition-all duration-500 group-hover:translate-x-4 group-hover:italic group-hover:text-vm md:text-7xl">{f.t}</h3>
                    <span className="font-mono text-xs text-paper/50">0{i + 1}</span>
                  </div>
                  <p className="mt-3 text-sm text-paper/55 md:hidden">{f.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative hidden md:block">
            <div className="sticky top-32 rounded-3xl border border-paper/20 p-8">
              <p data-pv-tag className="font-mono text-[11px] uppercase tracking-[.2em] text-vm">{copy.features[0].tag}</p>
              <p data-pv-num className="outline-num serif mt-6 text-[10rem] leading-[.8]">01</p>
              <p data-pv-d className="mt-8 text-lg text-paper/70">{copy.features[0].d}</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section id="results" className="bg-ink px-5 pb-28 text-paper md:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-10 border-t border-paper/20 pt-16 md:grid-cols-3">
          {copy.stats.map((s) => (
            <div key={s.label}>
              <p className="serif text-[6rem] leading-[.85] md:text-[7.5rem] xl:text-[8.5rem]"><span data-count={s.value}>0</span><span className="italic text-vm">{s.suffix}</span></p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[.2em] text-paper/55">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* QUOTE (paper again) */}
      <section className="rounded-t-[2.5rem] bg-paper px-5 py-28 md:rounded-t-[4rem] md:px-10 md:py-44" style={{ marginTop: "-2.5rem", position: "relative" }}>
        <div className="mx-auto max-w-[1100px] text-center">
          <p className="serif text-[5rem] leading-none text-vm">&ldquo;</p>
          <p data-reveal className="serif text-4xl leading-[1.05] md:text-7xl">{copy.quote}</p>
          <p data-reveal className="mt-10 font-mono text-[11px] uppercase tracking-[.2em]">{copy.quoteBy}</p>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="relative overflow-hidden bg-vm px-5 py-28 text-ink md:px-10 md:py-44">
        <span aria-hidden className="spin pointer-events-none absolute -right-[8vw] top-1/2 -translate-y-1/2 select-none text-[48vw] leading-none text-ink/90 md:text-[34vw]">✦</span>
        <div className="mx-auto max-w-[1400px]">
          <h2 className="serif text-[18vw] leading-[.84] sm:text-[14vw] md:text-[11vw]">
            <span className="line-mask"><span data-cta-line>{copy.cta[0]}</span></span>
            <span className="line-mask"><span data-cta-line className="italic">{copy.cta[1]}</span></span>
          </h2>
          <div data-reveal className="mt-14 flex flex-wrap items-center gap-6">
            <a data-magnet href="#" className="ink-btn">Get started free <Arrow /></a>
            <p className="max-w-xs text-ink/75">Filler: free to start, no card needed, cancel any time.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="overflow-hidden bg-ink px-5 pt-16 text-paper md:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <p className="serif text-4xl">{copy.name}</p>
          {copy.footerCols.map((c) => (
            <div key={c.h}><p className="mb-4 font-mono text-[11px] uppercase tracking-[.2em] text-paper/50">{c.h}</p><ul className="space-y-2 text-paper/80">{c.l.map((x) => <li key={x}><a href="#">{x}</a></li>)}</ul></div>
          ))}
        </div>
        <p data-wordmark className="serif select-none whitespace-nowrap pt-10 text-center text-[21vw] leading-[.78] text-paper/10">productname</p>
      </footer>
    </Motion>
  );
}
