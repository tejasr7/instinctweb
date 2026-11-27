import { Reveal, Spotlight, Count, ProductTabs, Pricing } from "@/components/Client";

const logos = ["Acme", "Globex", "Initech", "Umbrella", "Hooli", "Soylent", "Stark", "Wayne", "Vandelay", "Pied Piper"];
const bento = [
  { t: "Instant previews", d: "Every change gets its own live URL in seconds, so feedback happens on the real thing.", c: "md:col-span-2", viz: "preview" },
  { t: "Zero-config CI", d: "Sensible defaults that just work. Tune it only when you want to.", c: "", viz: "ci" },
  { t: "Safe rollouts", d: "Canary, percent-based and instant rollback built in.", c: "", viz: "roll" },
  { t: "Insights that matter", d: "See where time goes from first commit to production. No dashboards to build.", c: "md:col-span-2", viz: "insight" },
];
const faqs = [
  ["How long does setup take?", "Most teams connect their repo and ship their first change in under ten minutes."],
  ["Can I self-host?", "Yes. The Scale plan includes a self-hosted option with the same features."],
  ["Is there a free trial?", "Every paid plan starts with a 14 day trial. No card needed."],
  ["How does billing work?", "Per active seat, monthly or yearly. Add or remove seats whenever you like."],
];

function Viz({ k }: { k: string }) {
  if (k === "preview") return (
    <div className="mt-6 grid grid-cols-3 gap-3">{["feat/login", "fix/cart", "feat/search"].map((b, n) => (
      <div key={b} className="rounded-xl border border-white/10 bg-black/30 p-3"><div className="h-20 rounded-lg bg-gradient-to-br from-[#6d5cf5]/60 to-[#4cc9f0]/40" style={{ opacity: 1 - n * 0.15 }} /><div className="mt-3 font-mono text-[11px] text-white/60">{b}</div><div className="mt-1 flex items-center gap-1.5 text-[11px] text-emerald-300"><span className="dot h-1.5 w-1.5 rounded-full bg-emerald-300" />Ready</div></div>))}</div>);
  if (k === "ci") return (
    <div className="mt-6 space-y-2 font-mono text-[11px]">{["lint", "types", "tests", "build"].map((s) => (<div key={s} className="flex items-center justify-between rounded-lg bg-black/30 px-3 py-2"><span className="text-white/70">{s}</span><span className="text-emerald-300">passed</span></div>))}</div>);
  if (k === "roll") return (
    <div className="mt-6"><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#8b7bff] to-[#7cf2c4]" /></div><div className="mt-3 flex justify-between font-mono text-[11px] text-white/55"><span>5%</span><span className="text-white">68% live</span><span>100%</span></div></div>);
  return (
    <svg viewBox="0 0 400 110" className="mt-6 w-full"><defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8b7bff" stopOpacity=".5" /><stop offset="1" stopColor="#8b7bff" stopOpacity="0" /></linearGradient></defs>
      <path d="M0 90 C40 80 60 85 100 60 S160 70 200 45 S290 55 330 25 S380 20 400 10 V110 H0Z" fill="url(#g)" /><path d="M0 90 C40 80 60 85 100 60 S160 70 200 45 S290 55 330 25 S380 20 400 10" fill="none" stroke="#8b7bff" strokeWidth="2.5" /></svg>);
}

export default function Page() {
  return (
    <main className="relative">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/[.06] bg-[#07070b]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-2 font-semibold tracking-tight"><span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[#9a8cff] to-[#4cc9f0] text-black">N</span>Northwind</a>
          <div className="hidden gap-8 text-sm text-white/60 md:flex"><a href="#product" className="hover:text-white">Product</a><a href="#features" className="hover:text-white">Features</a><a href="#pricing" className="hover:text-white">Pricing</a><a href="#faq" className="hover:text-white">FAQ</a></div>
          <div className="flex items-center gap-2"><a href="#" className="hidden px-3 text-sm text-white/70 hover:text-white sm:block">Log in</a><a href="#pricing" className="btn btn-primary !py-2 !text-sm">Get started</a></div>
        </div>
      </nav>

      <section className="relative overflow-hidden px-5 pb-24 pt-36 md:pt-44">
        <div className="grid-bg absolute inset-0" />
        <div className="glow -left-20 top-0 h-[420px] w-[420px] bg-[#6d5cf5]/45" /><div className="glow -right-24 top-24 h-[380px] w-[380px] bg-[#4cc9f0]/25" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal><a href="#features" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 pl-2 pr-4 text-xs text-white/75"><span className="rounded-full bg-gradient-to-r from-[#8b7bff] to-[#4cc9f0] px-2 py-0.5 font-semibold text-black">New</span>Instant previews are here &rarr;</a></Reveal>
          <Reveal delay={80}><h1 className="grad-text mt-7 text-[2.9rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-7xl md:text-[5.6rem]">Ship software<br />without the <span className="grad-accent">chaos.</span></h1></Reveal>
          <Reveal delay={160}><p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-white/60">Filler pitch: one honest sentence about what your product does. Faster reviews, calmer releases, and a team that actually enjoys shipping.</p></Reveal>
          <Reveal delay={240}><div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"><a href="#pricing" className="btn btn-primary w-full sm:w-auto">Start for free &rarr;</a><a href="#product" className="btn btn-ghost w-full sm:w-auto">See how it works</a></div><p className="mt-4 text-xs text-white/40">Free forever for small teams. No card needed.</p></Reveal>
        </div>
        <Reveal delay={320} className="relative mx-auto mt-16 max-w-5xl"><div className="float" id="product"><ProductTabs /></div></Reveal>
      </section>

      <section className="border-y border-white/[.06] py-10">
        <p className="mb-6 text-center text-xs uppercase tracking-[.2em] text-white/40">Trusted by teams who ship</p>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]"><div className="marquee flex w-max gap-14 pr-14">{[...logos, ...logos].map((l, n) => (<span key={n} className="text-2xl font-semibold tracking-tight text-white/35">{l}</span>))}</div></div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-5 py-28">
        <Reveal><div className="max-w-2xl"><p className="text-sm font-medium text-[#8b7bff]">Features</p><h2 className="grad-text mt-3 text-4xl font-semibold tracking-tight md:text-6xl">Everything you need. Nothing you don&apos;t.</h2></div></Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {bento.map((b, n) => (
            <Reveal key={b.t} delay={n * 80} className={b.c}>
              <Spotlight className="card card-hover h-full p-7"><h3 className="text-xl font-semibold tracking-tight">{b.t}</h3><p className="mt-2 max-w-md text-sm leading-relaxed text-white/60">{b.d}</p><Viz k={b.viz} /></Spotlight>
            </Reveal>))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <div className="card grid gap-10 p-10 text-center md:grid-cols-3">
          {[[40, "%", "faster to merge"], [12000, "+", "teams on board"], [99, ".9%", "uptime"]].map(([v, s, l]) => (
            <div key={String(l)}><div className="grad-text text-5xl font-semibold tracking-tight md:text-6xl"><Count to={v as number} suffix={s as string} /></div><div className="mt-2 text-sm text-white/55">{l}</div></div>))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-28 text-center">
        <Reveal><p className="grad-text text-2xl font-medium leading-snug tracking-tight md:text-4xl">&ldquo;Filler testimonial. We went from waiting days on reviews to shipping several times a day. It&apos;s the first tool the whole team actually likes.&rdquo;</p>
          <div className="mt-8 flex items-center justify-center gap-3 text-left"><span className="h-11 w-11 rounded-full bg-gradient-to-br from-[#8b7bff] to-[#4cc9f0]" /><div><div className="text-sm font-medium">Jane Doe</div><div className="text-xs text-white/50">VP Engineering, Acme</div></div></div></Reveal>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-5 pb-28">
        <Reveal><div className="mb-10 text-center"><p className="text-sm font-medium text-[#8b7bff]">Pricing</p><h2 className="grad-text mt-3 text-4xl font-semibold tracking-tight md:text-6xl">Simple, honest pricing.</h2></div></Reveal>
        <Pricing />
      </section>

      <section id="faq" className="mx-auto max-w-3xl px-5 pb-28">
        <h2 className="grad-text mb-10 text-center text-4xl font-semibold tracking-tight">Questions, answered.</h2>
        <div className="space-y-3">{faqs.map(([q, a]) => (
          <details key={q} className="card group px-6 py-5"><summary className="flex items-center justify-between gap-4 font-medium">{q}<span className="plus text-2xl font-light text-white/50 transition-transform">+</span></summary><p className="mt-3 text-sm leading-relaxed text-white/60">{a}</p></details>))}</div>
      </section>

      <section className="px-5 pb-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#2a2170] via-[#171233] to-[#0b1a2a] p-10 text-center md:p-20">
          <div className="glow left-1/2 top-0 h-72 w-72 -translate-x-1/2 bg-[#8b7bff]/40" />
          <h2 className="grad-text relative text-4xl font-semibold tracking-tight md:text-6xl">Ready to ship calmly?</h2>
          <p className="relative mx-auto mt-4 max-w-md text-white/65">Join thousands of teams. Set up in minutes, free to start.</p>
          <a href="#pricing" className="btn btn-primary relative mt-8">Get started free &rarr;</a>
        </div>
      </section>

      <footer className="border-t border-white/[.06] px-5 py-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 text-sm text-white/45 md:flex-row"><span>&copy; 2026 Northwind. Placeholder brand.</span><div className="flex gap-6"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Contact</a></div></div>
      </footer>
    </main>
  );
}
