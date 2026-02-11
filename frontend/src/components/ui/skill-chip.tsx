"use client";

import { cn } from "@/lib/utils";

export function SkillChip({ name, proficiency }: { name: string; proficiency?: number }) {
  const profColors: Record<number, string> = {
    1: "bg-slate-100 text-slate-700 border-slate-200",
    2: "bg-blue-50 text-blue-700 border-blue-200",
    3: "bg-cyan-50 text-cyan-700 border-cyan-200",
    4: "bg-emerald-50 text-emerald-700 border-emerald-200",
    5: "bg-violet-50 text-violet-700 border-violet-200",
  };
  const color = proficiency ? profColors[proficiency] || profColors[3] : "bg-slate-100 text-slate-600 border-slate-200";

  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium", color)}>
      {name}
      {proficiency && (
        <span className="ml-0.5 text-[10px] opacity-70">{proficiency}/5</span>
      )}
    </span>
  );
}
