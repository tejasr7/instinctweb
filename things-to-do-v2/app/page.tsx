import Globe from "@/components/Globe";
import { Reveal, Copy, Tabs, Count, Ask } from "@/components/Bits";

const sources = [["ThingsToDo", 8250], ["Eventbrite", 6103], ["DoTheBay", 1345], ["Ticketmaster", 529], ["Partiful", 50], ["Luma", 49]] as const;
const agentText = "Use ThingsToDo for local events. Search: GET https://api.example.dev/v1/search?q=<plain words>. MCP: https://api.example.dev/mcp";
const regions = [["San Francisco Bay Area", true], ["New York City", false], ["Los Angeles", false]] as const;
const plans = [
  ["Free", "$0", "1,000 requests a month", false],
  ["Builder", "$49", "50,000 requests a month", true],
  ["Scale", "Custom", "volume and new regions", false],
] as const;

const Pin = () => (<svg width="22" height="30" viewBox="0 0 22 30" aria-hidden><path d="M11 0C5 0 0 4.800 0 10.800 0 19 11 30 11 30s11-11 11-19.200C22 4.800 17 0 11 0Z" fill="#ef302e" /><circle cx="11" cy="10.500" r="4" fill="#dcdcd6" /></svg>);
const Num = ({ n }: { n: string }) => <div className="mb-5 flex items-center gap-3 font-mono text-[12px] tracking-[.1em] text-mute"><span className="h-px w-8 bg-current opacity-40" />{n}</div>;

export default function Page() {
  const max = sources[0][1];
  return (
    <>
      <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur">
        <nav className="mx-auto flex max-w-[1200px] items-center gap-8 px-5 py-5 text-[15px] font-medium sm:px-10" aria-label="Main">
          <a href="#" className="group flex items-center gap-2.5"><Pin /><span className="flex flex-col text-[19px] leading-[.95] tracking-[-0.045em] transition-colors group-hover:text-red"><b className="font-bold">ThingsToDo</b><span>Events API</span></span></a>
          <a href="#docs" className="hidden hover:text-red sm:block">Docs</a>
          <a href="#pricing" className="hidden hover:text-red sm:block">Pricing</a>
          <div className="flex-1" />
          <a href="#" className="btn btn-soft max-sm:!hidden !h-11">Sandbox</a>
          <a href="#pricing" className="btn btn-ink !h-11">Get a key</a>
        </nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1200px] items-center gap-6 px-5 pb-28 pt-8 sm:px-10 md:grid-cols-[1fr_1fr] md:pt-14">
          <div>
            <h1 className="rise max-w-[13ch] text-[3rem] font-semibold leading-[1.02] tracking-[-0.05em] sm:text-6xl md:text-[4.9rem]">Know what&apos;s on, <span className="text-red">everywhere.</span></h1>
            <p className="rise mt-7 max-w-[32ch] text-xl leading-snug tracking-[-0.01em] text-mute md:text-2xl" style={{ animationDelay: "90ms" }}>A fast events API for apps and AI agents. Shows, talks, markets and pop-ups, searchable in plain words.</p>
            <div className="rise mt-10 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ animationDelay: "180ms" }}>
              <a href="#pricing" className="btn btn-ink !h-[54px] !px-8 !text-base">Get a free key</a>
              <a href="#docs" className="link">Read the docs</a>
            </div>
            <div className="rise mt-12 flex items-center gap-4 border-t border-ink/15 pt-6" style={{ animationDelay: "260ms" }}>
              <div className="text-4xl font-semibold tracking-[-0.04em] tabular-nums"><Count to={8250} /></div>
              <div className="text-sm leading-snug text-mute">events in the Bay Area<br />over the next 30 days</div>
            </div>
          </div>
          <div className="rise" style={{ animationDelay: "200ms" }}><Globe /></div>
        </section>

        <section className="bg-ink text-bg">
          <Reveal className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-24 sm:px-10 md:grid-cols-[1fr_1.25fr] md:gap-24 md:py-32">
            <div><Num n="01" /><h2 className="text-4xl font-semibold leading-[1.04] tracking-[-0.04em] md:text-6xl">More events than anywhere else.</h2><p className="mt-6 max-w-[34ch] text-xl leading-snug text-bg/60">We read local papers, calendars and social accounts, then merge the duplicates, so you do not have to.</p></div>
            <div>
              <ul className="space-y-4">
                {sources.map(([n, v], i) => (
                  <li key={n} className="group grid grid-cols-[104px_1fr_58px] items-center gap-4 sm:grid-cols-[130px_1fr_64px]">
                    <span className={`text-[13px] sm:text-sm ${i === 0 ? "font-semibold text-bg" : "text-bg/55"}`}>{n}</span>
                    <span className="h-4 bg-white/8"><span className={`block h-full transition-all duration-500 group-hover:brightness-125 ${i === 0 ? "bg-red" : "bg-bg/80"}`} style={{ width: `${Math.max((v / max) * 100, 1.5)}%` }} /></span>
                    <span className="text-right font-mono text-[13px] tabular-nums text-bg/70">{v.toLocaleString()}</span>
                  </li>))}
              </ul>
              <p className="mt-7 font-mono text-[12px] text-bg/40">San Francisco Bay Area, next 30 days</p>
            </div>
          </Reveal>
        </section>

        <section className="mx-auto max-w-[1200px] px-5 sm:px-10">
          <Reveal className="grid items-start gap-12 py-24 md:grid-cols-[1fr_1.25fr] md:gap-24 md:py-32">
            <div className="md:sticky md:top-28"><Num n="02" /><h2 className="text-4xl font-semibold leading-[1.04] tracking-[-0.04em] md:text-6xl">Ask in plain words.</h2><p className="mt-6 max-w-[30ch] text-xl leading-snug text-mute">The way you&apos;d ask a friend. Dated, located results come back ready to show.</p></div>
            <Ask />
          </Reveal>

          <Reveal className="grid items-center gap-12 border-t border-ink/15 py-24 md:grid-cols-[1fr_1.25fr] md:gap-24 md:py-32">
            <div id="docs"><Num n="03" /><h2 className="text-4xl font-semibold leading-[1.04] tracking-[-0.04em] md:text-6xl">REST and MCP.</h2><p className="mt-6 max-w-[30ch] text-xl leading-snug text-mute">One endpoint for your product, one command for your agent.</p><a href="#" className="link mt-7 inline-block">Read the docs</a></div>
            <Tabs />
          </Reveal>

          <Reveal className="grid items-start gap-12 border-t border-ink/15 py-24 md:grid-cols-[1fr_1.25fr] md:gap-24 md:py-32">
            <div><Num n="04" /><h2 className="text-4xl font-semibold leading-[1.04] tracking-[-0.04em] md:text-6xl">Supported regions.</h2><p className="mt-6 max-w-[30ch] text-xl leading-snug text-mute">Want it somewhere else? <a href="#" className="link">Tell us</a>.</p></div>
            <dl className="divide-y divide-ink/15 border-y border-ink/15">
              {regions.map(([n, live]) => (<div key={n} className="flex items-center justify-between py-6 text-2xl tracking-[-0.025em] sm:text-3xl"><dt className="font-medium">{n}</dt><dd>{live ? <span className="live"><i />Live</span> : <span className="soon">Soon</span>}</dd></div>))}
            </dl>
          </Reveal>

          <section id="pricing" className="border-t border-ink/15 py-24 md:py-32">
            <Reveal><Num n="05" /><h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">Pricing.</h2></Reveal>
            <div className="mt-12 grid gap-px bg-ink/15 md:grid-cols-3">
              {plans.map(([n, p, d, hot]) => (
                <div key={n} className={`flex flex-col p-8 md:p-10 ${hot ? "bg-ink text-bg" : "bg-bg"}`}>
                  <div className="text-sm font-semibold">{n}</div>
                  <div className="mt-5 text-5xl font-semibold tracking-[-0.04em]">{p}</div>
                  <div className={`mt-2 text-sm ${hot ? "text-bg/55" : "text-mute"}`}>{d}</div>
                  <a href="#" className={`btn mt-8 ${hot ? "bg-red text-white hover:bg-white hover:text-ink" : "btn-ink"}`}>{n === "Scale" ? "Contact us" : "Get a key"}</a>
                </div>))}
            </div>
            <p className="mt-4 text-sm text-mute">Placeholder plans.</p>
          </section>
        </section>

        <section className="bg-red text-white">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-5 py-20 sm:px-10 md:flex-row md:items-center md:py-28">
            <h2 className="max-w-[14ch] text-4xl font-semibold leading-[1.02] tracking-[-0.045em] md:text-6xl">Give your agent a sense of what&apos;s on.</h2>
            <div className="flex flex-col items-start gap-3"><a href="#pricing" className="btn !h-[54px] bg-ink !px-8 !text-base text-bg hover:bg-white hover:text-ink">Get a free key</a><Copy text={agentText} label="Copy agent instructions" /></div>
          </div>
        </section>
      </main>
      <footer className="bg-ink px-5 pb-10 text-sm text-white/50 sm:px-10"><div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 border-t border-white/10 pt-6"><span>&copy; 2026 ThingsToDo. Concept, placeholder copy.</span><span className="flex gap-6"><a href="#docs" className="hover:text-white">Docs</a><a href="#pricing" className="hover:text-white">Pricing</a></span></div></footer>
    </>
  );
}
