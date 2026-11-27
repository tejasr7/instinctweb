import { MapPin, ArrowUpRight, Check } from "lucide-react";
import { Globe } from "@/components/globe";
import { Ask } from "@/components/ask";
import { CodeTabs, CopyButton } from "@/components/code-tabs";
import { Bar, Count, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const sources = [["ThingsToDo", 8250], ["Eventbrite", 6103], ["DoTheBay", 1345], ["Ticketmaster", 529], ["Partiful", 50], ["Luma", 49]] as const;
const agentText = "Use ThingsToDo for local events. Search: GET https://api.example.dev/v1/search?q=<plain words>. MCP: https://api.example.dev/mcp";
const regions = [["San Francisco Bay Area", true], ["New York City", false], ["Los Angeles", false]] as const;
const plans = [
  { n: "Free", p: "$0", d: "1,000 requests a month", f: ["Plain-words search", "REST and MCP"], hot: false },
  { n: "Builder", p: "$49", d: "50,000 requests a month", f: ["Everything in Free", "Priority latency", "Email support"], hot: true },
  { n: "Scale", p: "Custom", d: "Volume and new regions", f: ["Everything in Builder", "New regions on request", "Shared channel"], hot: false },
] as const;
const faqs = [
  ["How fresh is the data?", "Sources are re-read throughout the day and duplicates are merged before they reach the API."],
  ["Can my AI agent use it directly?", "Yes. Add the MCP server with one command and your agent can search in plain words."],
  ["Which cities are live?", "The San Francisco Bay Area today. New York City and Los Angeles are next."],
] as const;

const Eyebrow = ({ n, label }: { n: string; label: string }) => (
  <div className="mb-5 flex items-center gap-3 font-mono text-[12px] tracking-[.1em] opacity-60"><span className="h-px w-8 bg-current" />{n} / {label}</div>
);
const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="text-4xl font-semibold leading-[1.04] tracking-[-0.04em] md:text-6xl">{children}</h2>;

export default function Page() {
  const max = sources[0][1];
  return (
    <>
      <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-[1200px] items-center gap-8 px-5 py-4 text-[15px] font-medium sm:px-10" aria-label="Main">
          <a href="#" className="group flex items-center gap-2.5">
            <MapPin className="size-7 fill-red text-red [&>circle]:fill-bg [&>circle]:stroke-bg" strokeWidth={1.5} />
            <span className="flex flex-col text-[19px] leading-[.95] tracking-[-0.045em] transition-colors group-hover:text-red"><b className="font-bold">ThingsToDo</b><span>Events API</span></span>
          </a>
          <a href="#docs" className="hidden hover:text-red sm:block">Docs</a>
          <a href="#pricing" className="hidden hover:text-red sm:block">Pricing</a>
          <a href="#faq" className="hidden hover:text-red sm:block">FAQ</a>
          <div className="flex-1" />
          <Button variant="soft" className="max-sm:hidden">Sandbox</Button>
          <Button asChild><a href="#pricing">Get a key</a></Button>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-[1200px] items-center gap-6 px-5 pb-24 pt-8 sm:px-10 md:grid-cols-2 md:pt-14">
          <Stagger>
            <StaggerItem><h1 className="max-w-[13ch] text-[3rem] font-semibold leading-[1.02] tracking-[-0.05em] sm:text-6xl md:text-[4.9rem]">Know what&apos;s on, <span className="text-red">everywhere.</span></h1></StaggerItem>
            <StaggerItem><p className="mt-7 max-w-[32ch] text-xl leading-snug tracking-[-0.01em] text-mute md:text-2xl">A fast events API for apps and AI agents. Shows, talks, markets and pop-ups, searchable in plain words.</p></StaggerItem>
            <StaggerItem className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4"><Button size="lg" asChild><a href="#pricing">Get a free key</a></Button><a href="#docs" className="link">Read the docs</a></StaggerItem>
            <StaggerItem className="mt-12 flex items-center gap-4 border-t border-ink/15 pt-6">
              <div className="text-4xl font-semibold tracking-[-0.04em] tabular-nums"><Count to={8250} /></div>
              <div className="text-sm leading-snug text-mute">events in the Bay Area<br />over the next 30 days</div>
            </StaggerItem>
          </Stagger>
          <Reveal delay={0.15}><Globe /></Reveal>
        </section>

        <section className="px-3 sm:px-5">
          <div className="mx-auto max-w-[1360px] rounded-[2rem] bg-ink text-bg">
            <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-20 sm:px-10 md:grid-cols-[1fr_1.25fr] md:gap-24 md:py-28">
              <Reveal><Eyebrow n="01" label="Coverage" /><H2>More events than anywhere else.</H2><p className="mt-6 max-w-[34ch] text-xl leading-snug text-bg/60">We read local papers, calendars and social accounts, then merge the duplicates, so you do not have to.</p></Reveal>
              <div>
                <ul className="space-y-4">
                  {sources.map(([n, v], i) => (
                    <li key={n} className="grid grid-cols-[104px_1fr_58px] items-center gap-4 sm:grid-cols-[130px_1fr_64px]">
                      <span className={`text-[13px] sm:text-sm ${i === 0 ? "font-semibold" : "text-bg/55"}`}>{n}</span>
                      <Bar pct={Math.max((v / max) * 100, 1.5)} hot={i === 0} />
                      <span className="text-right font-mono text-[13px] tabular-nums text-bg/70">{v.toLocaleString()}</span>
                    </li>))}
                </ul>
                <p className="mt-7 font-mono text-[12px] text-bg/40">San Francisco Bay Area, next 30 days</p>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
          <div className="grid items-start gap-12 py-24 md:grid-cols-[1fr_1.25fr] md:gap-24 md:py-32">
            <Reveal className="md:sticky md:top-28"><Eyebrow n="02" label="Search" /><H2>Ask in plain words.</H2><p className="mt-6 max-w-[30ch] text-xl leading-snug text-mute">The way you&apos;d ask a friend. Dated, located results come back ready to show.</p></Reveal>
            <Reveal delay={0.1}><Ask /></Reveal>
          </div>

          <div id="docs" className="grid items-center gap-12 border-t border-ink/15 py-24 md:grid-cols-[1fr_1.25fr] md:gap-24 md:py-32">
            <Reveal><Eyebrow n="03" label="Developers" /><H2>REST and MCP.</H2><p className="mt-6 max-w-[30ch] text-xl leading-snug text-mute">One endpoint for your product, one command for your agent.</p><a href="#" className="link mt-7 inline-flex items-center gap-1">Read the docs <ArrowUpRight className="size-4" /></a></Reveal>
            <Reveal delay={0.1}><CodeTabs /></Reveal>
          </div>

          <div className="grid items-start gap-12 border-t border-ink/15 py-24 md:grid-cols-[1fr_1.25fr] md:gap-24 md:py-32">
            <Reveal><Eyebrow n="04" label="Regions" /><H2>Supported regions.</H2><p className="mt-6 max-w-[30ch] text-xl leading-snug text-mute">Want it somewhere else? <a href="#" className="link">Tell us</a>.</p></Reveal>
            <Stagger as="ul" className="divide-y divide-ink/15 border-y border-ink/15">
              {regions.map(([n, live]) => (
                <StaggerItem as="li" key={n} className="flex items-center justify-between py-6 text-2xl tracking-[-0.025em] sm:text-3xl">
                  <span className="font-medium">{n}</span>
                  {live
                    ? <span className="inline-flex items-center gap-2 rounded-full bg-[#46d25a] px-3.5 py-2 text-sm font-semibold leading-none text-[#08260f]"><i className="size-[7px] animate-pulse rounded-full bg-[#08260f]" />Live</span>
                    : <span className="rounded-full bg-panel px-3.5 py-2 text-sm font-semibold leading-none text-mute">Soon</span>}
                </StaggerItem>))}
            </Stagger>
          </div>

          <section id="pricing" className="border-t border-ink/15 py-24 md:py-32">
            <Reveal><Eyebrow n="05" label="Pricing" /><H2>Pricing.</H2></Reveal>
            <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
              {plans.map((pl) => (
                <StaggerItem key={pl.n} className={`flex flex-col rounded-3xl p-8 md:p-10 ${pl.hot ? "bg-ink text-bg" : "bg-panel"}`}>
                  <div className="flex items-center justify-between text-sm font-semibold">{pl.n}{pl.hot && <span className="rounded-full bg-red px-2.5 py-1 text-[11px] text-white">Popular</span>}</div>
                  <div className="mt-5 text-5xl font-semibold tracking-[-0.04em]">{pl.p}</div>
                  <div className={`mt-2 text-sm ${pl.hot ? "text-bg/55" : "text-mute"}`}>{pl.d}</div>
                  <ul className="mt-6 flex-1 space-y-2.5 text-sm">{pl.f.map((x) => <li key={x} className="flex items-center gap-2.5"><Check className="size-4 text-red" />{x}</li>)}</ul>
                  <Button asChild variant={pl.hot ? "red" : "ink"} className="mt-8"><a href="#">{pl.n === "Scale" ? "Contact us" : "Get a key"}</a></Button>
                </StaggerItem>))}
            </Stagger>
            <p className="mt-4 text-sm text-mute">Placeholder plans.</p>
          </section>

          <section id="faq" className="grid items-start gap-12 border-t border-ink/15 py-24 md:grid-cols-[1fr_1.25fr] md:gap-24 md:py-32">
            <Reveal><Eyebrow n="06" label="FAQ" /><H2>Questions.</H2></Reveal>
            <Reveal delay={0.1}>
              <Accordion type="single" collapsible defaultValue="0" className="border-t border-ink/15">
                {faqs.map(([q, a], i) => <AccordionItem key={q} value={String(i)}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>)}
              </Accordion>
            </Reveal>
          </section>
        </div>

        <section className="px-3 pb-3 sm:px-5 sm:pb-5">
          <div className="mx-auto max-w-[1360px] rounded-[2rem] bg-red text-white">
            <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-5 py-16 sm:px-10 md:flex-row md:items-center md:py-24">
              <h2 className="max-w-[14ch] text-4xl font-semibold leading-[1.02] tracking-[-0.045em] md:text-6xl">Give your agent a sense of what&apos;s on.</h2>
              <div className="flex flex-col items-start gap-3"><Button asChild size="lg" className="bg-ink text-bg hover:bg-white hover:text-ink"><a href="#pricing">Get a free key</a></Button><CopyButton text={agentText} label="Copy agent instructions" /></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="px-5 pb-10 pt-6 text-sm text-mute sm:px-10"><div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4"><span>&copy; 2026 ThingsToDo. Concept, placeholder copy.</span><span className="flex gap-6"><a href="#docs" className="hover:text-ink">Docs</a><a href="#pricing" className="hover:text-ink">Pricing</a></span></div></footer>
    </>
  );
}
