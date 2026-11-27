import "./globals.css";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { SmoothScroll } from "@/components/motion";
import { GeistMono } from "geist/font/mono";
export const metadata: Metadata = { title: "ThingsToDo Events API", description: "Fast, accurate, localized events API for agentic applications." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}><body><SmoothScroll />{children}</body></html>);
}
