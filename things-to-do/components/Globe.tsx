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
    const proj = (lon: number, lat: number) => {
      const l = lon * R + rot, p = lat * R, tilt = 0.32;
      const x = Math.cos(p) * Math.sin(l), y0 = Math.sin(p), z0 = Math.cos(p) * Math.cos(l);
      const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt), z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
      return [x, y, z] as const;
    };
    const draw = (now: number) => {
      const r = w / 2 - 4, c = w / 2;
      ctx.clearRect(0, 0, w, w);
      const g = ctx.createRadialGradient(c - r * 0.35, c - r * 0.4, r * 0.1, c, c, r);
      g.addColorStop(0, "#2f62d6"); g.addColorStop(1, "#122f86");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c, c, r, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) { ctx.beginPath(); let s = false; for (let lon = -180; lon <= 180; lon += 4) { const [x, y, z] = proj(lon, lat); if (z > 0) { const px = c + x * r, py = c - y * r; s ? ctx.lineTo(px, py) : ctx.moveTo(px, py); s = true; } else s = false; } ctx.stroke(); }
      const dot = Math.max(1.6, w / 200);
      for (const [lon, lat] of land as number[][]) {
        const [x, y, z] = proj(lon, lat); if (z <= 0.02) continue;
        ctx.fillStyle = `rgba(80,225,100,${0.55 + z * 0.45})`;
        ctx.fillRect(c + x * r - dot / 2, c - y * r - dot / 2, dot, dot);
      }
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
