"use client";
import { useState } from "react";
import { Check, Copy as CopyIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export function CopyButton({ text, label = "Copy", variant = "ghost" }: { text: string; label?: string; variant?: "ghost" | "ink" }) {
  const [ok, setOk] = useState(false);
  return (
    <Button variant={variant} size="sm" className="h-9 px-4 text-[13px]" onClick={() => { navigator.clipboard?.writeText(text); setOk(true); setTimeout(() => setOk(false), 1600); }}>
      {ok ? <Check className="size-3.5" /> : <CopyIcon className="size-3.5" />}{ok ? "Copied" : label}
    </Button>
  );
}

const tabs: [string, string][] = [
  ["REST", `curl "https://api.example.dev/v1/search?q=jazz+tonight" \\\n  -H "Authorization: Bearer $KEY"`],
  ["MCP", `claude mcp add --transport http thingstodo \\\n  https://api.example.dev/mcp`],
  ["Python", `import requests\n\nr = requests.get(\n  "https://api.example.dev/v1/search",\n  params={"q": "jazz tonight"},\n  headers={"Authorization": f"Bearer {KEY}"},\n)\nprint(r.json()["results"][0]["title"])`],
];
export function CodeTabs() {
  const [v, setV] = useState("REST");
  return (
    <Tabs value={v} onValueChange={setV} className="overflow-hidden rounded-2xl bg-ink text-bg">
      <div className="flex items-center justify-between border-b border-white/10 pl-2 pr-3">
        <TabsList>{tabs.map(([k]) => <TabsTrigger key={k} value={k}>{k}</TabsTrigger>)}</TabsList>
        <CopyButton text={tabs.find(([k]) => k === v)![1]} />
      </div>
      {tabs.map(([k, c]) => <TabsContent key={k} value={k}><pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:text-[14px]">{c}</pre></TabsContent>)}
    </Tabs>
  );
}
