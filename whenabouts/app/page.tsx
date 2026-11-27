import Wheel from "@/components/Wheel";
import { Reveal, Copy, Ask, Tabs } from "@/components/Bits";

const sources = [["Whenabouts", 9420], ["Ticketing sites", 6103], ["City calendars", 2210], ["Venue pages", 1345], ["Social posts", 480], ["Invite apps", 99]] as const;
const agent = "Use the Whenabouts API for local events. Search: GET https://api.whenabouts.dev/v1/search?q=<plain words>. MCP: https://api.whenabouts.dev/mcp";
const cities = [["San Francisco Bay Area", "Live", "Mar 2026"], ["New York City", "Next", "Q1"], ["Los Angeles", "Next", "Q2"], ["Your city", "Ask us", ""]] as const;
const plans = [
  ["Hobby", "$0", "1,000 calls a month", ["Bay Area", "REST and MCP", "Community help"], false],
  ["Builder", "$49", "a month, 50,000 calls", ["Every live city", "Webhooks for new events", "Email support"], true],
  ["Scale", "Custom", "volume and new cities", ["Cities on request", "Uptime commitment", "Shared Slack"], false],
] as const;

function Mark() { return (<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden><circle cx="15" cy="15" r="14" fill="#0f1424" /><circle cx="15" cy="15" r="9" fill="none" stroke="#f3eee4" strokeOpacity=".35" /><path d="M15 15 21.500 8" stroke="#ff5a1f" strokeWidth="2.200" strokeLinecap="round" /><circle cx="15" cy="15" r="2" fill="#f3eee4" /></svg>); }

export default function Page() {
  const max = sources[0][1];
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/85 backdrop-blur">
        <nav className="mx-auto flex h-[68px] max-w-[1240px] items-center gap-8 px-5 sm:px-10" aria-label="Main">
          <a href="#" className="flex items-center gap-2.5"><Mark /><span className="serif text-[26px] leading-none tracking-[-0.03em]">whenabouts</span></a>
          <a href="#ask" className="u hidden text-[15px] sm:block">How it works</a>
          <a href="#docs" className="u hidden text-[15px] sm:block">Docs</a>
          <a href="#pricing" className="u hidden text-[15px] sm:block">Pricing</a>
          <div className="flex-1" />
          <a href="#" className="u hidden text-[15px] sm:block">Sandbox</a>
          <a href="#pricing" className="btn btn-ink !h-10">Get a key</a>
        </nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-24 pt-14 sm:px-10 md:grid-cols-[1.02fr_1fr] md:pt-20">
          <div>
            <p className="rise font-mono text-[12px] uppercase tracking-[.16em] text-mute">The live events API</p>
            <h1 className="serif rise mt-5 text-[3.4rem] leading-[0.96] sm:text-[5rem] md:text-[6.2rem]" style={{ animationDelay: "70ms" }}>What&apos;s on, <em className="text-tang">anywhere,</em> right now.</h1>
            <p className="rise mt-7 max-w-[32ch] text-xl leading-snug text-ink/70" style={{ animationDelay: "150ms" }}>One call returns the shows, markets, talks and pop-ups happening near anyone, any hour of the day.</p>
            <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "230ms" }}>
              <a href="#pricing" className="btn btn-ink !h-[52px] !px-7">Get a free key</a>
              <a href="#docs" className="btn btn-line !h-[52px] !px-6">Read the docs</a>
              <Copy text={agent} label="Copy agent prompt" tone="light" />
            </div>
          </div>
          <div className="rise" style={{ animationDelay: "180ms" }}><Wheel /></div>
        </section>

        <section className="bg-night text-cream">
          <Reveal className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-24 sm:px-10 md:grid-cols-[1fr_1.3fr] md:gap-20 md:py-32">
            <div>
              <h2 className="serif text-5xl leading-[1] md:text-7xl">Every source, <em className="text-tang">one</em> answer.</h2>
              <p className="mt-6 max-w-[34ch] text-xl leading-snug text-cream/65">We read the local papers, calendars, venue pages and social posts, then merge the duplicates, so you do not have to.</p>
            </div>
            <div>
              <ul className="space-y-3">
                {sources.map(([n, v], i) => (
                  <li key={n} className="grid grid-cols-[110px_1fr_56px] items-center gap-3 sm:grid-cols-[140px_1fr_64px]">
                    <span className={`text-[13px] sm:text-sm ${i === 0 ? "text-cream" : "text-cream/55"}`}>{n}</span>
                    <span className="h-3 rounded-full bg-white/8"><span className="block h-full rounded-full" style={{ width: `${Math.max((v / max) * 100, 2)}%`, background: i === 0 ? "#ff5a1f" : "#f3eee4", opacity: i === 0 ? 1 : 0.8 }} /></span>
                    <span className="text-right font-mono text-[13px] tabular-nums text-cream/70">{v.toLocaleString()}</span>
                  </li>))}
              </ul>
              <p className="mt-6 font-mono text-[12px] text-cream/45">Events in the Bay Area over the next 30 days</p>
            </div>
          </Reveal>
        </section>

        <section id="ask" className="mx-auto max-w-[1240px] px-5 sm:px-10">
          <Reveal className="grid items-start gap-12 py-24 md:grid-cols-[1fr_1.3fr] md:gap-20 md:py-32">
            <div className="md:sticky md:top-28"><h2 className="serif text-5xl leading-[1] md:text-7xl">Ask the way you&apos;d ask a <em className="text-tang">friend.</em></h2><p className="mt-6 max-w-[32ch] text-xl leading-snug text-ink/65">Plain words in. Dated, located, ready-to-show results out.</p></div>
            <Ask />
          </Reveal>

          <Reveal className="grid items-center gap-12 border-t border-ink/10 py-24 md:grid-cols-[1fr_1.3fr] md:gap-20 md:py-32">
            <div id="docs"><h2 className="serif text-5xl leading-[1] md:text-7xl">Built for apps <em className="text-tang">and</em> agents.</h2><p className="mt-6 max-w-[32ch] text-xl leading-snug text-ink/65">A clean REST endpoint for your product, and one command to give an AI agent the same view of the city.</p><a href="#" className="u mt-7 inline-block font-medium">Read the docs &rarr;</a></div>
            <Tabs />
          </Reveal>

          <Reveal className="grid items-start gap-12 border-t border-ink/10 py-24 md:grid-cols-[1fr_1.3fr] md:gap-20 md:py-32">
            <div><h2 className="serif text-5xl leading-[1] md:text-7xl">Where we <em className="text-tang">are.</em></h2><p className="mt-6 max-w-[30ch] text-xl leading-snug text-ink/65">Starting in the Bay, then outward, one city at a time.</p></div>
            <ul className="divide-y divide-ink/12 border-y border-ink/12">
              {cities.map(([c, s, d], i) => (
                <li key={c} className="flex items-center justify-between gap-4 py-6">
                  <span className="serif text-3xl sm:text-4xl">{c}</span>
                  <span className="flex items-center gap-3 text-sm"><span className="hidden text-mute sm:inline">{d}</span><span className={`rounded-full px-3.5 py-1.5 font-medium ${i === 0 ? "bg-tang text-white" : "border border-ink/20 text-ink/70"}`}>{s}</span></span>
                </li>))}
            </ul>
          </Reveal>

          <section id="pricing" className="border-t border-ink/10 py-24 md:py-32">
            <Reveal><h2 className="serif text-5xl leading-[1] md:text-7xl">Simple <em className="text-tang">pricing.</em></h2><p className="mt-4 text-sm text-mute">Placeholder plans.</p></Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {plans.map(([n, p, d, f, hot]) => (
                <div key={n} className={`rounded-2xl p-8 ${hot ? "bg-night text-cream" : "bg-cream2"}`}>
                  <div className="font-mono text-[12px] uppercase tracking-[.14em] opacity-60">{n}</div>
                  <div className="serif mt-4 text-6xl leading-none">{p}</div>
                  <div className="mt-2 text-sm opacity-60">{d}</div>
                  <a href="#" className={`btn mt-7 w-full ${hot ? "btn-tang" : "btn-ink"}`}>{n === "Scale" ? "Talk to us" : "Get a key"}</a>
                  <ul className="mt-7 space-y-3 text-[15px]">{f.map((x) => (<li key={x} className="flex gap-3"><span className="text-tang">&#9679;</span>{x}</li>))}</ul>
                </div>))}
            </div>
          </section>
        </section>

        <section className="bg-tang text-white">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-8 px-5 py-20 sm:px-10 md:flex-row md:items-center md:py-28">
            <h2 className="serif max-w-[14ch] text-5xl leading-[0.98] md:text-7xl">Give your app a pulse.</h2>
            <div className="flex flex-col items-start gap-4"><a href="#pricing" className="btn !h-[54px] bg-night !px-8 text-cream hover:bg-white hover:text-night">Get a free key</a><Copy text={agent} label="Copy agent prompt" /></div>
          </div>
        </section>
      </main>
      <footer className="bg-night px-5 py-10 text-sm text-cream/50 sm:px-10"><div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4"><span className="flex items-center gap-2.5"><Mark /><span className="serif text-xl text-cream">whenabouts</span></span><span>&copy; 2026 Whenabouts. Concept, placeholder copy.</span><span className="flex gap-6"><a href="#docs" className="hover:text-cream">Docs</a><a href="#pricing" className="hover:text-cream">Pricing</a><a href="#" className="hover:text-cream">Terms</a></span></div></footer>
    </>
  );
}
