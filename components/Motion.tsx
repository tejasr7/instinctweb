"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function Motion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const el = root.current!;
    const q = <T extends HTMLElement>(s: string) => Array.from(el.querySelectorAll<T>(s));
    const fmt = (c: HTMLElement, v: number) => (c.textContent = Math.round(v).toLocaleString());
    q("[data-count]").forEach((c) => fmt(c, Number(c.dataset.count)));
    if (reduce) { q("[data-w]").forEach((w) => (w.style.opacity = "1")); return; }

    let lenis: Lenis | null = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis!.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    q("[data-w]").forEach((w) => (w.style.opacity = ".16"));

    const ctx = gsap.context(() => {
      // hero intro
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .from("[data-nav]", { y: -30, opacity: 0, duration: 1 })
        .from("[data-line]", { yPercent: 118, rotate: 4, duration: 1.4, stagger: 0.14 }, 0.1)
        .from("[data-hero]", { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.5)
        .from("[data-slab]", { y: -140, opacity: 0, duration: 1.4, stagger: 0.1, ease: "power4.out" }, 0.3)
        .from("[data-badge]", { scale: 0, opacity: 0, duration: 1 }, 1);

      // hero stack: spread layers + rotate on scroll
      const slabs = q("[data-slab]");
      const st = gsap.timeline({ scrollTrigger: { trigger: "[data-stack]", start: "top 70%", end: "bottom -20%", scrub: 0.8 } });
      slabs.forEach((s, i) => st.to(s, { z: i * 70 - 60, duration: 1, ease: "none" }, 0));
      st.to("[data-stack]", { rotateZ: -22, rotateX: 48, duration: 1, ease: "none" }, 0);
      gsap.to("[data-stack]", { y: 0 }); // keep transform parts registered
      // gentle idle float
      slabs.forEach((s, i) => gsap.to(s, { y: "+=6", duration: 2 + i * 0.25, repeat: -1, yoyo: true, ease: "sine.inOut" }));

      // scrub statement words (highlight words go vermilion)
      q("[data-w]").forEach((w) => { if (w.dataset.hl) w.style.color = "#ff4a1c"; });
      gsap.to("[data-w]", { opacity: 1, stagger: 0.12, ease: "none",
        scrollTrigger: { trigger: "[data-scrub]", start: "top 78%", end: "bottom 50%", scrub: true } });

      // reveals
      q("[data-reveal]").forEach((r) => gsap.from(r, { y: 40, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: r, start: "top 90%" } }));
      gsap.from("[data-cta-line]", { yPercent: 118, rotate: 3, duration: 1.3, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: "[data-cta-line]", start: "top 90%" } });
      gsap.from("[data-wordmark]", { yPercent: 50, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: "[data-wordmark]", start: "top 105%" } });

      // counters
      q("[data-count]").forEach((c) => {
        const end = Number(c.dataset.count); const o = { v: 0 }; c.textContent = "0";
        gsap.to(o, { v: end, duration: 2.4, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 92%", once: true }, onUpdate: () => fmt(c, o.v) });
      });

      // pinned horizontal process
      const track = el.querySelector<HTMLElement>("[data-track]")!;
      const panels = q("[data-panel]");
      const dist = () => track.scrollWidth - window.innerWidth;
      const h = gsap.to(track, { x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: "[data-process]", start: "top top", end: () => "+=" + dist() * 1.1, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (self) => { const n = Math.min(3, Math.floor(self.progress * 3 + 0.0001) + 1); const pc = el.querySelector("[data-pcount]"); if (pc) pc.textContent = "0" + n; } } });
      panels.forEach((p) => {
        const bars = p.querySelectorAll("[data-bar]");
        gsap.from(bars, { x: 120, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: p, containerAnimation: h, start: "left 65%", toggleActions: "play none none reverse" } });
      });

      // feature index: preview panel
      const tag = el.querySelector<HTMLElement>("[data-pv-tag]"), num = el.querySelector<HTMLElement>("[data-pv-num]"), d = el.querySelector<HTMLElement>("[data-pv-d]");
      q("[data-row]").forEach((r) => r.addEventListener("pointerenter", () => {
        if (!tag || !num || !d) return;
        gsap.fromTo([tag, num, d], { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: "power3.out" });
        tag.textContent = r.dataset.tag!; num.textContent = r.dataset.i!; d.textContent = r.dataset.d!;
      }));
      gsap.from("[data-row]", { y: 40, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: "#features", start: "top 70%" } });

      // magnetic buttons
      q("[data-magnet]").forEach((m) => {
        const xTo = gsap.quickTo(m, "x", { duration: 0.5, ease: "power3" }), yTo = gsap.quickTo(m, "y", { duration: 0.5, ease: "power3" });
        m.addEventListener("pointermove", (e) => { const r = m.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.4); });
        m.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
      });

      // custom cursor
      const cur = el.querySelector<HTMLElement>("[data-cursor]");
      if (cur && fine) {
        const cx = gsap.quickTo(cur, "x", { duration: 0.25, ease: "power3" }), cy = gsap.quickTo(cur, "y", { duration: 0.25, ease: "power3" });
        const move = (e: PointerEvent) => { cx(e.clientX - 6); cy(e.clientY - 6); };
        window.addEventListener("pointermove", move);
        q("a,[data-row]").forEach((a) => {
          a.addEventListener("pointerenter", () => gsap.to(cur, { scale: 4, duration: 0.3 }));
          a.addEventListener("pointerleave", () => gsap.to(cur, { scale: 1, duration: 0.3 }));
        });
      }
    }, el);

    return () => { ctx.revert(); gsap.ticker.remove(tick); lenis?.destroy(); lenis = null; };
  }, []);
  return <div ref={root}>{children}</div>;
}
