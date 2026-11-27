import { Copy, Ask } from "@/components/Bits";

const curl = `curl "https://api.whenabouts.dev/v1/search" \\\n  -G --data-urlencode "q=jazz tonight" \\\n  -H "Authorization: Bearer $KEY"`;

function Mark() { return (<svg width="28" height="28" viewBox="0 0 30 30" aria-hidden><circle cx="15" cy="15" r="14" fill="#0f1424" /><path d="M15 15 21.500 8" stroke="#ff5a1f" strokeWidth="2.400" strokeLinecap="round" /><circle cx="15" cy="15" r="2.200" fill="#f3eee4" /></svg>); }

export default function Page() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-40">
        <nav className="mx-auto flex h-24 max-w-[1100px] items-center justify-between px-6" aria-label="Main">
          <a href="#" className="flex items-center gap-2.5"><Mark /><span className="serif text-[26px] leading-none">whenabouts</span></a>
          <div className="flex items-center gap-7 text-[15px]"><a href="#docs" className="u hidden sm:block">Docs</a><a href="#start" className="btn btn-ink !h-10">Get a key</a></div>
        </nav>
      </header>
      <main>
        <section className="mx-auto max-w-[1100px] px-6 pb-32 pt-44 md:pt-56">
          <h1 className="serif rise max-w-[11ch] text-[3.6rem] leading-[0.95] sm:text-[6rem] md:text-[8rem]">What&apos;s on, <em className="text-tang">right now.</em></h1>
          <p className="rise mt-8 max-w-[30ch] text-xl leading-snug text-ink/65 md:text-2xl" style={{ animationDelay: "90ms" }}>A live events API. Ask in plain words, get the night back.</p>
          <div className="rise mt-24 max-w-[820px]" style={{ animationDelay: "200ms" }}><Ask /></div>
        </section>

        <section id="docs" className="bg-night text-cream">
          <div className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 py-32 md:grid-cols-2 md:gap-24 md:py-44">
            <h2 className="serif text-5xl leading-[1] md:text-7xl">One call. <em className="text-tang">That&apos;s it.</em></h2>
            <div>
              <pre className="overflow-x-auto font-mono text-[13px] leading-7 text-cream/85 sm:text-[15px]">{curl}</pre>
              <div className="mt-8 flex items-center gap-5"><Copy text={curl} label="Copy request" /><a href="#" className="u text-[15px]">Full docs &rarr;</a></div>
            </div>
          </div>
        </section>

        <section id="start" className="mx-auto max-w-[1100px] px-6 py-32 text-center md:py-44">
          <h2 className="serif mx-auto max-w-[14ch] text-5xl leading-[1] md:text-7xl">Free to start. <em className="text-tang">Live in the Bay.</em></h2>
          <p className="mx-auto mt-6 max-w-[34ch] text-lg text-ink/60">New York and Los Angeles are next.</p>
          <a href="#" className="btn btn-ink mt-10 !h-[56px] !px-9 !text-base">Get a free key</a>
        </section>
      </main>
      <footer className="px-6 pb-10"><div className="mx-auto flex max-w-[1100px] justify-between border-t border-ink/10 pt-6 text-sm text-mute"><span>&copy; 2026 Whenabouts. Concept, placeholder copy.</span><a href="#docs" className="u">Docs</a></div></footer>
    </>
  );
}
