"use client";
import { useEffect, useRef } from "react";
import land from "@/data/land.json";

const pings: [number, number, string][] = [
  [-122.4, 37.8, "Comedy night · San Francisco · 7:00 PM"],
  [-118.2, 34.05, "Taco pop-up · Los Angeles · 6:00 PM"],
  [-74, 40.7, "Jazz set · New York · 9:00 PM"],
  [-87.6, 41.9, "House night · Chicago · 10:00 PM"],
  [-0.12, 51.5, "Night market · London · 5:00 PM"],
];
const R = Math.PI / 180;

export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  const label = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, raf = 0, rot = 100 * R, drag = false, lx = 0, vel = 0.0035, t0 = performance.now();
    const fit = () => { const r = cv.getBoundingClientRect(); const d = Math.min(devicePixelRatio || 1, 2); w = r.width; cv.width = w * d; cv.height = w * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    fit(); const ro = new ResizeObserver(fit); ro.observe(cv);
    const vec = (lon: number, lat: number) => { const l = lon * R, p = lat * R; return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)] as const; };
    const view = (v: readonly number[], k = 1) => {
      const c0 = Math.cos(rot), s0 = Math.sin(rot), tilt = 0.32;
      const x = (v[0] * c0 + v[2] * s0) * k, z0 = (-v[0] * s0 + v[2] * c0) * k, y0 = v[1] * k;
      const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt), z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
      return [x, y, z] as const;
    };
    const proj = (lon: number, lat: number) => view(vec(lon, lat));
    const arcs: [number, number][] = [[0, 2], [0, 4], [2, 4], [3, 2], [1, 0]];
    const draw = (now: number) => {
      const r = w / 2 - 4, c = w / 2;
      ctx.clearRect(0, 0, w, w);
      const g = ctx.createRadialGradient(c - r * 0.35, c - r * 0.4, r * 0.1, c, c, r);
      g.addColorStop(0, "#2f62d6"); g.addColorStop(1, "#122f86");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c, c, r, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.07)"; ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) { ctx.beginPath(); let s = false; for (let lon = -180; lon <= 180; lon += 4) { const [x, y, z] = proj(lon, lat); if (z > 0) { const px = c + x * r, py = c - y * r; s ? ctx.lineTo(px, py) : ctx.moveTo(px, py); s = true; } else s = false; } ctx.stroke(); }
      const dot = Math.max(1.7, w / 190);
      for (const [lon, lat] of land as number[][]) {
        const [x, y, z] = proj(lon, lat); if (z <= 0.02) continue;
        ctx.fillStyle = `rgba(80,225,100,${0.55 + z * 0.45})`;
        ctx.fillRect(c + x * r - dot / 2, c - y * r - dot / 2, dot, dot);
      }
      arcs.forEach(([a, b], ai) => {
        const A = vec(pings[a][0], pings[a][1]), B = vec(pings[b][0], pings[b][1]);
        const om = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])));
        const prog = reduce ? 1 : (((now - t0) / 4200 + ai * 0.37) % 1);
        ctx.beginPath(); let st = false;
        for (let i = 0; i <= 40; i++) {
          const u = i / 40; if (u > Math.min(1, prog * 1.3)) break;
          const sa = Math.sin((1 - u) * om) / Math.sin(om), sb = Math.sin(u * om) / Math.sin(om);
          const v = [sa * A[0] + sb * B[0], sa * A[1] + sb * B[1], sa * A[2] + sb * B[2]];
          const [x, y, z] = view(v, 1 + 0.22 * Math.sin(Math.PI * u));
          if (z < 0.05) { st = false; continue; }
          const px = c + x * r, py = c - y * r; st ? ctx.lineTo(px, py) : ctx.moveTo(px, py); st = true;
        }
        ctx.strokeStyle = `rgba(255,255,255,${reduce ? 0.4 : 0.55 * (1 - Math.max(0, prog - 0.7) / 0.3)})`; ctx.lineWidth = 1.4; ctx.stroke();
      });
      const k = Math.floor(((now - t0) / 3200) % pings.length), ph = ((now - t0) % 3200) / 3200;
      let shown = false;
      pings.forEach(([lon, lat, txt], i) => {
        const [x, y, z] = proj(lon, lat); if (z <= 0.15) return;
        const px = c + x * r, py = c - y * r;
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(px, py, 2.4, 0, 7); ctx.fill();
        if (i === k) {
          ctx.strokeStyle = `rgba(255,255,255,${1 - ph})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(px, py, 4 + ph * 16, 0, 7); ctx.stroke();
          if (label.current) { const lw = label.current.offsetWidth; const lx2 = px + 14 + lw > w ? px - 14 - lw : px + 14; label.current.style.transform = `translate(${Math.max(0, lx2)}px, ${py - 34}px)`; label.current.textContent = txt; label.current.style.opacity = ph < 0.9 ? "1" : "0"; shown = true; }
        }
      });
      if (!shown && label.current) label.current.style.opacity = "0";
      if (!drag && !reduce) rot += vel;
    };
    const loop = (n: number) => { draw(n); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const down = (e: PointerEvent) => { drag = true; lx = e.clientX; cv.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (!drag) return; rot += (e.clientX - lx) * 0.006; lx = e.clientX; };
    const up = () => { drag = false; };
    cv.addEventListener("pointerdown", down); cv.addEventListener("pointermove", move); cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); cv.removeEventListener("pointerdown", down); cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerup", up); cv.removeEventListener("pointercancel", up); };
  }, []);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      <canvas ref={ref} className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" aria-label="Rotating globe with live event markers" />
      <div ref={label} className="pointer-events-none absolute left-0 top-0 whitespace-nowrap bg-ink px-2.5 py-1.5 font-mono text-[11px] text-[#dcdcd6] opacity-0 transition-opacity duration-300" />
    </div>
  );
}
