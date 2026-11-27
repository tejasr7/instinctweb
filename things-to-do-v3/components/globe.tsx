"use client";
import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { useReducedMotion } from "motion/react";

const SF: [number, number] = [37.77, -122.42];
const cities: [number, number][] = [[40.71, -74.0], [34.05, -118.24], [51.5, -0.12], [35.68, 139.69], [-33.87, 151.2], [-23.55, -46.63]];

export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current!; let phi = 0.55; let raf = 0; let drag: number | null = null; let off = 0;
    const size = () => canvas.offsetWidth;
    const g = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio, 2), width: size() * 2, height: size() * 2, phi, theta: 0.28,
      dark: 0.75, diffuse: 1.2, mapSamples: 24000, mapBrightness: 9, mapBaseBrightness: 0.0, scale: 1.08,
      baseColor: [0.2, 0.4, 1], markerColor: [0.94, 0.19, 0.18], glowColor: [0.55, 0.65, 1],
      markers: [{ location: SF, size: 0.09 }, ...cities.map((c) => ({ location: c, size: 0.035 }))],
      arcs: cities.map((c) => ({ from: SF, to: c })), arcColor: [1, 1, 1], arcWidth: 0.5, arcHeight: 0.28, markerElevation: 0.01,
    });
    const tick = () => { if (drag === null && !reduce) phi += 0.0035; g.update({ phi: phi + off, width: size() * 2, height: size() * 2 }); raf = requestAnimationFrame(tick); };
    tick();
    const down = (e: PointerEvent) => { drag = e.clientX - off * 200; canvas.style.cursor = "grabbing"; };
    const up = () => { if (drag !== null) { phi += off; off = 0; } drag = null; canvas.style.cursor = "grab"; };
    const move = (e: PointerEvent) => { if (drag !== null) off = (e.clientX - drag) / 200; };
    canvas.addEventListener("pointerdown", down); window.addEventListener("pointerup", up); window.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); g.destroy(); canvas.removeEventListener("pointerdown", down); window.removeEventListener("pointerup", up); window.removeEventListener("pointermove", move); };
  }, [reduce]);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      <canvas ref={ref} className="size-full cursor-grab touch-pan-y" aria-label="Rotating globe with event routes from San Francisco" />
      <div className="pointer-events-none absolute left-[8%] top-[18%] rounded-md bg-ink/85 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur">Comedy night · San Francisco · 7:00 PM</div>
    </div>
  );
}
