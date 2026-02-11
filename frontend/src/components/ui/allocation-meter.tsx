"use client";

import { cn } from "@/lib/utils";

interface AllocationMeterProps {
  percent: number;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
}

export function AllocationMeter({ percent, showLabel = true, size = "md" }: AllocationMeterProps) {
  const getColor = (pct: number) => {
    if (pct === 0) return "bg-slate-300";
    if (pct <= 30) return "bg-red-400";
    if (pct <= 70) return "bg-yellow-400";
    if (pct <= 100) return "bg-green-500";
    return "bg-purple-500";
  };

  const heights: Record<string, string> = { sm: "h-1.5", md: "h-2.5", lg: "h-4" };
  const clamped = Math.min(percent, 150);

  return (
    <div className="flex items-center gap-2">
      <div className={cn("w-full rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden", heights[size])}>
        <div
          className={cn("rounded-full transition-all duration-300", heights[size], getColor(percent))}
          style={{ width: `${Math.min((clamped / 100) * 100, 100)}%` }}
        />
      </div>
      {showLabel && (
        <span className={cn("text-xs font-medium whitespace-nowrap", percent > 100 ? "text-purple-600" : "text-slate-600")}>
          {Math.round(percent)}%
        </span>
      )}
    </div>
  );
}
