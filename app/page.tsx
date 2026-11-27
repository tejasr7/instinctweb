import { Nav, Logo } from "@/components/Nav";

const Check = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 flex-none"><path d="m5 12 5 5 9-10" /></svg>);

function PRMock() {
  const files = [["app/api/orders.ts", "+42 -8"], ["lib/queue.ts", "+18 -3"], ["tests/orders.test.ts", "+64"]];
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_0_rgba(0,0,0,.03),0_30px_60px_-30px_rgba(0,0,0,.25)]">
      <div className="flex items-center justify-between border-b border-line px-5 py-3 text-sm">
        <div className="flex items-center gap-3"><span className="rounded-full bg-[#e8f3ea] px-2 py-0.5 text-xs font-medium text-[#1d6b34]">Open</span><b className="font-medium">Add retry queue for failed orders</b><span className="hidden text-mute sm:inline">#482</span></div>
        <span className="hidden font-mono text-xs text-mute sm:block">3 of 4 in stack</span>
      </div>
      <div className="grid md:grid-cols-[230px_1fr]">
        <div className="hidden border-r border-line bg-[#faf9f6] p-4 md:block">
          <div className="mb-3 text-[11px] font-medium uppercase tracking-[.08em] text-mute">Stack</div>
          {[["fix: idempotency keys", "merged"], ["Add retry queue", "you are here"], ["Backoff and jitter", "review"], ["Docs for retries", "draft"]].map(([t, s], n) => (
            <div key={t} className={`mb-1 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] ${n === 1 ? "bg-white shadow-[0_0_0_1px_#e0ddd5]" : ""}`}>
              <span className={`h-2 w-2 flex-none rounded-full ${n === 0 ? "bg-[#1d6b34]" : n === 1 ? "bg-accent" : "bg-[#c9c6bd]"}`} /><span className="flex-1 truncate">{t}</span><span className="text-[11px] text-mute">{s}</span></div>))}
        </div>
        <div className="min-w-0 p-5">
          {files.map(([f, c]) => (<div key={f} className="mb-2 flex justify-between rounded-lg border border-line px-3 py-2 font-mono text-xs"><span>{f}</span><span className="text-mute">{c}</span></div>))}
          <pre className="mt-3 overflow-x-auto rounded-lg bg-[#faf9f6] p-3 font-mono text-[12px] leading-6"><span className="block text-mute">@@ lib/queue.ts</span><span className="block bg-[#fdecec] text-[#9b1c1c]">- await send(order);</span><span className="block bg-[#e8f3ea] text-[#17592b]">+ await retry(() =&gt; send(order), {"{"} attempts: 5 {"}"});</span><span className="block text-mute">  log.info(&quot;queued&quot;, order.id);</span></pre>
          <div className="mt-3 flex gap-3 rounded-lg border border-line p-3 text-[13px]"><span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-ink text-[11px] text-white">AI</span><span className="text-mute"><b className="font-medium text-ink">Reviewer</b> This retries on every error, including validation failures. Limit it to network errors?</span></div>
        </div>
      </div>
    </div>
  );
}

const features = [
  ["Stacked changes", "Break big work into small, reviewable pull requests that build on each other. Restack and resolve conflicts across the whole stack with one command.", ["Branch, restack and sync from the CLI", "Review each layer on its own", "Never wait on a parent PR again"]],
  ["Review that keeps up", "Every PR gets a fast first pass that catches real bugs, so humans spend their time on design and intent.", ["High-signal comments, low noise", "Suggested fixes you can apply in one click", "Learns your team's conventions"]],
  ["A merge queue that understands stacks", "Land a whole stack in order. Checks run against the real merge result, so main stays green.", ["Stack-aware ordering", "Automatic rebase and retry", "Clear status on every PR"]],
];
const plans = [
  ["Hobby", "$0", "For individuals and open source.", ["Unlimited public repos", "Stacked changes CLI", "Community support"]],
  ["Team", "$24", "per seat, billed monthly.", ["Everything in Hobby", "Private repos", "AI review and merge queue", "Priority support"]],
  ["Enterprise", "Custom", "For larger orgs.", ["Everything in Team", "SSO and audit logs", "Self-hosted option", "Dedicated manager"]],
];
const faqs = [
  ["How long does setup take?", "Connect GitHub and install the CLI. Most teams ship their first stack within ten minutes."],
  ["Does it work with our existing repos?", "Yes. It sits on top of normal Git branches and GitHub pull requests."],
  ["Can we self-host?", "The Enterprise plan includes a self-hosted option."],
  ["Is there a free trial?", "Team starts with a 30 day trial. No card needed."],
];
const cols = [["Product", ["Stacked changes", "Code review", "Merge queue", "Insights", "Pricing"]], ["Resources", ["Docs", "Blog", "Guides", "Changelog", "Status"]], ["Company", ["About", "Careers", "Contact", "Security"]], ["Legal", ["Privacy", "Terms", "DPA"]]] as const;

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <section className="mx-auto max-w-[1200px] px-5 pb-20 pt-40 md:pt-48">
          <h1 className="rise max-w-4xl text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl md:text-[5.2rem]">The next generation of code review.</h1>
          <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-mute" style={{ animationDelay: "80ms" }}>Filler pitch: stacked pull requests, fast reviews and a merge queue that keeps main green. Built for teams that ship every day.</p>
          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "160ms" }}>
            <a href="#" className="btn btn-dark !h-11 !px-5">Get started <span className="arr">&rarr;</span></a>
            <a href="#pricing" className="btn btn-line !h-11 !px-5">View pricing</a>
            <span className="text-sm text-mute">Free for 30 days. No credit card.</span>
          </div>
          <div className="rise mt-16" style={{ animationDelay: "240ms" }}><PRMock /></div>
        </section>

        <section className="border-y border-line py-10">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-10 gap-y-4 px-5 text-xl font-semibold tracking-tight text-[#a8a59c]">
            <span className="w-full text-xs font-medium uppercase tracking-[.1em] text-mute md:w-auto">Used by teams at</span>{["Acme", "Globex", "Initech", "Umbrella", "Hooli", "Soylent"].map((l) => (<span key={l}>{l}</span>))}
          </div>
        </section>

        <div className="mx-auto max-w-[1200px] px-5 py-12">
          {features.map(([t, d, b], n) => (
            <section key={t as string} className="grid items-center gap-10 border-b border-line py-16 last:border-0 md:grid-cols-2 md:gap-16">
              <div className={n % 2 ? "md:order-2" : ""}>
                <div className="font-mono text-xs text-mute">0{n + 1}</div>
                <h2 className="mt-3 max-w-md text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-[2.6rem]">{t as string}</h2>
                <p className="mt-4 max-w-md leading-relaxed text-mute">{d as string}</p>
                <ul className="mt-6 space-y-2.5 text-[15px]">{(b as string[]).map((x) => (<li key={x} className="flex gap-2.5"><Check />{x}</li>))}</ul>
                <a href="#" className="btn btn-line mt-8">Learn more <span className="arr">&rarr;</span></a>
              </div>
              <div className={`rounded-2xl border border-line bg-[#f3f1ec] p-6 ${n % 2 ? "md:order-1" : ""}`}>
                <div className="space-y-2.5 rounded-xl border border-line bg-white p-4 font-mono text-[12px]">
                  {(n === 0 ? ["main", "feat/retry-queue", "feat/backoff", "docs/retries"] : n === 1 ? ["Possible null on line 42", "Missing test for empty input", "Looks good: naming and types"] : ["#481 merged", "#482 checks running", "#483 queued", "#484 queued"]).map((r, i) => (
                    <div key={r} className="flex items-center gap-3 rounded-md border border-line px-3 py-2.5" style={{ marginLeft: n === 0 ? i * 14 : 0 }}><span className={`h-2 w-2 rounded-full ${i === 0 && n !== 1 ? "bg-[#1d6b34]" : i === 1 ? "bg-accent" : "bg-[#c9c6bd]"}`} />{r}</div>))}
                </div>
              </div>
            </section>))}
        </div>

        <section className="mx-auto max-w-[1200px] px-5 py-12">
          <figure className="rounded-2xl border border-line bg-white p-8 md:p-14">
            <blockquote className="max-w-3xl text-2xl font-medium leading-snug tracking-[-0.02em] md:text-[2rem]">Filler testimonial. We went from waiting days on reviews to merging several times a day.</blockquote>
            <figcaption className="mt-6 text-sm text-mute"><b className="font-medium text-ink">Jane Doe</b>, VP Engineering, Acme</figcaption>
          </figure>
        </section>

        <section id="pricing" className="mx-auto max-w-[1200px] px-5 py-24">
          <h2 className="max-w-lg text-4xl font-semibold tracking-[-0.035em] md:text-5xl">Pricing</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {plans.map(([n, p, d, f], i) => (
              <div key={n as string} className={`rounded-2xl border p-7 ${i === 1 ? "border-ink bg-white" : "border-line bg-white/50"}`}>
                <div className="text-sm font-medium">{n as string}</div>
                <div className="mt-3 text-4xl font-semibold tracking-[-0.03em]">{p as string}</div>
                <div className="mt-1 text-sm text-mute">{d as string}</div>
                <a href="#" className={`btn mt-6 w-full ${i === 1 ? "btn-dark" : "btn-line"}`}>{i === 2 ? "Contact sales" : "Get started"}</a>
                <ul className="mt-6 space-y-2.5 text-sm">{(f as string[]).map((x) => (<li key={x} className="flex gap-2.5"><Check />{x}</li>))}</ul>
              </div>))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 pb-24">
          <h2 className="mb-8 text-3xl font-semibold tracking-[-0.03em]">Frequently asked questions</h2>
          <div className="border-t border-line">{faqs.map(([q, a]) => (
            <details key={q} className="border-b border-line"><summary className="flex items-center justify-between gap-4 py-5 font-medium">{q}<span className="plus text-2xl font-light text-mute transition-transform">+</span></summary><p className="pb-5 pr-10 text-mute">{a}</p></details>))}</div>
        </section>

        <section className="px-5 pb-20">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 rounded-2xl bg-ink p-10 text-[#fbfaf8] md:flex-row md:items-center md:p-14">
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-4xl">Ship your next change in layers.</h2>
            <a href="#" className="btn !h-12 bg-[#fbfaf8] !px-6 text-ink hover:bg-white">Get started <span className="arr">&rarr;</span></a>
          </div>
        </section>
      </main>
      <footer className="border-t border-line px-5 py-14">
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div><Logo /><p className="mt-4 max-w-[220px] text-sm text-mute">Placeholder brand and copy.</p></div>
          {cols.map(([h, l]) => (<div key={h}><div className="mb-4 text-sm font-medium">{h}</div><ul className="space-y-2.5 text-sm text-mute">{l.map((x) => (<li key={x}><a href="#" className="hover:text-ink">{x}</a></li>))}</ul></div>))}
        </div>
        <div className="mx-auto mt-12 max-w-[1200px] text-xs text-mute">&copy; 2026 Northwind</div>
      </footer>
    </>
  );
}
