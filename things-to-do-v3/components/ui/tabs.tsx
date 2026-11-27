"use client";
import * as T from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";
export const Tabs = T.Root;
export const TabsList = ({ className, ...p }: T.TabsListProps) => <T.List className={cn("flex", className)} {...p} />;
export const TabsTrigger = ({ className, ...p }: T.TabsTriggerProps) => (
  <T.Trigger className={cn("px-4 py-3.5 font-mono text-[13px] text-white/50 transition hover:text-white data-[state=active]:text-white data-[state=active]:shadow-[inset_0_-2px_0_var(--color-red)]", className)} {...p} />
);
export const TabsContent = T.Content;
