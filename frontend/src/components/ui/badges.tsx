"use client";

import { cn } from "@/lib/utils";
import { EmployeeStatus } from "@/lib/types";

const statusConfig: Record<EmployeeStatus, { label: string; className: string }> = {
  bench: { label: "Bench", className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" },
  partial: { label: "Partial", className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200" },
  fully_allocated: { label: "Fully Allocated", className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" },
  over_allocated: { label: "Over-Allocated", className: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" },
};

export function StatusBadge({ status }: { status: EmployeeStatus }) {
  const config = statusConfig[status];
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", config.className)}>
      {config.label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: "low" | "medium" | "high" | "critical" }) {
  const colors: Record<string, string> = {
    low: "bg-slate-100 text-slate-700",
    medium: "bg-blue-100 text-blue-700",
    high: "bg-orange-100 text-orange-700",
    critical: "bg-red-100 text-red-700",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", colors[priority])}>
      {priority}
    </span>
  );
}

export function ProjectStatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    active: "bg-green-100 text-green-700",
    completed: "bg-slate-100 text-slate-700",
    on_hold: "bg-yellow-100 text-yellow-700",
    planned: "bg-blue-100 text-blue-700",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", colors[status] || colors.active)}>
      {status.replace("_", " ")}
    </span>
  );
}

export function AlertSeverityBadge({ severity }: { severity: "info" | "warning" | "critical" }) {
  const colors: Record<string, string> = {
    info: "bg-blue-100 text-blue-700",
    warning: "bg-yellow-100 text-yellow-700",
    critical: "bg-red-100 text-red-700",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", colors[severity])}>
      {severity}
    </span>
  );
}
