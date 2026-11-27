import Globe from "@/components/Globe";
import { Reveal, Copy, Typer, Tabs } from "@/components/Bits";

const sources = [["Things To Do API", 8250], ["Eventbrite", 6103], ["DoTheBay", 1345], ["Ticketmaster", 529], ["Partiful", 50], ["Luma", 49]] as const;
const agentText = "Use the Things To Do API for local events. Search: GET https://api.thingstodoapi.com/v1/search?q=<plain words>. MCP: https://api.thingstodoapi.com/mcp";
const regions = [["San Francisco Bay Area", true], ["New York City", false], ["Los Angeles", false]] as const;
const plans = [
  ["Free", "$0", "1,000 requests a month", ["Bay Area events", "REST and MCP", "Community support"], false],
  ["Builder", "$49", "per month, 50,000 requests", ["All live regions", "Higher rate limits", "Email support"], true],
  ["Scale", "Talk to us", "custom volume and regions", ["New regions on request", "Uptime commitment", "Shared Slack channel"], false],
] as const;

const Pin = () => (<svg width="22" height="30" viewBox="0 0 22 30" aria-hidden><path d="M11 0C5 0 0 4.8 0 10.8 0 19 11 30 11 30s11-11 11-19.200C22 4.800 17 0 11 0Z" fill="#ef302e" /><circle cx="11" cy="10.500" r="4" fill="#dcdcd6" /></svg>);

function Nav() {
  return (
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
  );
}

const K = ({ children }: { children: string }) => <span className="text-[#ef7a78]">{children}</span>;
const S = ({ children }: { children: string }) => <span className="text-[#9ee3a8]">{children}</span>;

export default function Page() {
  const max = sources[0][1];
  return (
    <>
      <Nav />
      <main>
        <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-20 pt-6 sm:px-10 md:grid-cols-[1.05fr_1fr] md:pt-10">
          <div>
            <h1 className="rise max-w-[13ch] text-[2.9rem] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl md:text-[4.9rem]">Fast, accurate, localized events API for <span className="text-red">agentic</span> applications.</h1>
            <p className="rise mt-6 max-w-[34ch] text-xl leading-snug tracking-[-0.01em] text-mute" style={{ animationDelay: "90ms" }}>The knowledge base for shows, talks, pop-ups, markets, festivals, and more.</p>
            <div className="rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ animationDelay: "180ms" }}>
              <a href="#pricing" className="btn btn-ink !h-[52px] !px-7 !text-base">Get a free key</a>
              <a href="#docs" className="link">Read the docs</a>
            </div>
            <div className="rise mt-5" style={{ animationDelay: "260ms" }}><Copy text={agentText} label="Copy agent instructions" dark={false} /></div>
          </div>
          <div className="rise" style={{ animationDelay: "200ms" }}><Globe /></div>
        </section>

        <section className="mx-auto max-w-[1200px] px-5 sm:px-10">
          <Reveal className="grid items-center gap-10 py-20 md:grid-cols-[1fr_1.35fr] md:gap-20 md:py-28">
            <div><h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-5xl">More events than anywhere else</h2><p className="mt-5 max-w-[36ch] text-xl leading-snug text-mute">We read all the sources: local papers, calendars, social media accounts and lots more so you don&apos;t have to.</p></div>
            <div className="bg-panel p-6 sm:p-8">
              <div className="flex h-[300px] items-end gap-3 sm:gap-5">
                {sources.map(([n, v], i) => (
                  <div key={n} className="flex flex-1 flex-col items-center justify-end">
                    <div className={`mb-2 text-sm tabular-nums ${i === 0 ? "font-bold" : "text-mute"}`}>{v.toLocaleString()}</div>
                    <div className={`grow w-full ${i === 0 ? "bg-red" : "bg-ink"}`} style={{ height: `${Math.max((v / max) * 230, 3)}px`, transitionDelay: `${i * 90}ms` }} />
                  </div>))}
              </div>
              <div className="mt-3 flex gap-3 sm:gap-5">{sources.map(([n], i) => (<div key={n} className={`flex-1 text-center text-[11px] font-semibold leading-tight sm:text-xs ${i === 0 ? "text-ink" : "text-mute"}`}>{n}</div>))}</div>
              <p className="mt-6 text-sm text-mute">San Francisco Bay Area, next 30 days</p>
            </div>
          </Reveal>

          <Reveal className="grid items-center gap-10 pb-20 md:grid-cols-[1fr_1.35fr] md:gap-20 md:pb-28">
            <div><h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-5xl">Ask in plain words</h2><p className="mt-5 text-xl leading-snug text-mute">The way you&apos;d ask a friend.</p></div>
            <div className="space-y-3">
              <Typer />
              <div className="bg-ink text-[#dcdcd6]">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-2.5"><span className="font-mono text-[12px] text-white/50">200 OK · 84 ms</span><Copy text={'curl "https://api.thingstodoapi.com/v1/search?q=comedy+in+san+francisco+this+weekend"'} label="Copy curl" /></div>
                <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:text-[14px]">{`{\n  `}<K>&quot;title&quot;</K>{`: `}<S>&quot;San Francisco POC Comedy Night&quot;</S>{`,\n  `}<K>&quot;category&quot;</K>{`: `}<S>&quot;arts&quot;</S>{`,\n  `}<K>&quot;starts_at&quot;</K>{`: `}<S>&quot;2026-11-14T03:00:00.000Z&quot;</S>{`,\n  `}<K>&quot;local&quot;</K>{`: { `}<K>&quot;date&quot;</K>{`: `}<S>&quot;2026-11-13&quot;</S>{`, `}<K>&quot;time&quot;</K>{`: `}<S>&quot;7:00 PM&quot;</S>{` },\n  `}<K>&quot;venue&quot;</K>{`: {\n    `}<K>&quot;name&quot;</K>{`: `}<S>&quot;The Function SF&quot;</S>{`,\n    `}<K>&quot;city&quot;</K>{`: `}<S>&quot;San Francisco&quot;</S>{`\n  },\n  `}<K>&quot;links&quot;</K>{`: { `}<K>&quot;tickets&quot;</K>{`: null }\n}`}</pre>
              </div>
            </div>
          </Reveal>

          <Reveal className="grid items-center gap-10 pb-20 md:grid-cols-[1fr_1.35fr] md:gap-20 md:pb-28">
            <div id="docs"><h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-5xl">REST and MCP</h2><p className="mt-5 text-xl leading-snug text-mute">Agent-ready knowledge base. One endpoint for apps, one command for agents.</p><a href="#" className="link mt-6 inline-block">Read the docs</a></div>
            <Tabs />
          </Reveal>

          <Reveal className="grid items-start gap-10 pb-20 md:grid-cols-[1fr_1.35fr] md:gap-20 md:pb-28">
            <div><h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-5xl">Supported regions</h2><p className="mt-5 max-w-[34ch] text-xl leading-snug text-mute">Want it somewhere else, or for something we don&apos;t cover yet? <a href="#" className="link">Tell us</a>.</p></div>
            <dl className="divide-y divide-ink/15 border-y border-ink/15">
              {regions.map(([n, live]) => (<div key={n} className="flex items-center justify-between py-5 text-xl sm:text-2xl"><dt className="font-medium tracking-[-0.02em]">{n}</dt><dd>{live ? <span className="live"><i />Live</span> : <span className="soon">Soon</span>}</dd></div>))}
            </dl>
          </Reveal>

          <section id="pricing" className="pb-24">
            <Reveal><h2 className="text-4xl font-semibold tracking-[-0.035em] md:text-5xl">Pricing</h2><p className="mt-3 text-sm text-mute">Placeholder plans, change freely.</p></Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {plans.map(([n, p, d, f, hot]) => (
                <div key={n} className={`p-7 ${hot ? "bg-ink text-[#dcdcd6]" : "bg-panel"}`}>
                  <div className="text-sm font-semibold">{n}</div>
                  <div className="mt-4 text-4xl font-semibold tracking-[-0.03em]">{p}</div>
                  <div className={`mt-1 text-sm ${hot ? "text-white/55" : "text-mute"}`}>{d}</div>
                  <a href="#" className={`btn mt-6 w-full ${hot ? "bg-red text-white hover:bg-white hover:text-ink" : "btn-ink"}`}>{n === "Scale" ? "Contact us" : "Get a key"}</a>
                  <ul className="mt-6 space-y-2.5 text-[15px]">{f.map((x) => (<li key={x} className="flex gap-2.5"><span className="text-red">&#9679;</span>{x}</li>))}</ul>
                </div>))}
            </div>
          </section>
        </section>

        <section className="bg-ink text-[#dcdcd6]">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-5 py-20 sm:px-10 md:flex-row md:items-center md:py-28">
            <h2 className="max-w-[16ch] text-4xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-6xl">Give your agent a sense of <span className="text-red">what&apos;s on.</span></h2>
            <div className="flex flex-col items-start gap-3"><a href="#pricing" className="btn !h-[52px] bg-red !px-7 !text-base text-white hover:bg-white hover:text-ink">Get a free key</a><Copy text={agentText} label="Copy agent instructions" /></div>
          </div>
        </section>
      </main>
      <footer className="bg-ink px-5 pb-10 text-sm text-white/50 sm:px-10"><div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 border-t border-white/10 pt-6"><span>&copy; 2026 ThingsToDo Events API (design recreation)</span><span className="flex gap-6"><a href="#docs" className="hover:text-white">Docs</a><a href="#pricing" className="hover:text-white">Pricing</a><a href="#" className="hover:text-white">Terms</a></span></div></footer>
    </>
  );
}
