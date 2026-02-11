"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { FilterBar } from "@/components/ui/filter-bar";
import { StatCard } from "@/components/ui/stat-card";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/badges";
import { Button } from "@/components/ui/button";
import { mockEmployees, mockUtilization } from "@/lib/mock-data";
import { BarChart3, TrendingDown, Users, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function UtilizationPage() {
  const [dateRange, setDateRange] = useState("week");

  const avgUtilization = Math.round(
    mockEmployees.reduce((sum, e) => sum + e.utilization_percent, 0) / mockEmployees.length
  );
  const underUtilized = mockEmployees.filter((e) => e.utilization_percent < 50);
  const benchEmployees = mockEmployees.filter((e) => e.status === "bench");

  // Build heatmap data
  const weeks = ["Jan 27", "Feb 03"];
  const heatmapData = mockEmployees.map((emp) => ({
    employee: emp,
    weeks: weeks.map((_, wi) => {
      const weekDate = wi === 0 ? "2026-01-27" : "2026-02-03";
      const record = mockUtilization.find(
        (u) => u.employee_id === emp.id && u.week_start === weekDate
      );
      return record?.utilization_percent ?? null;
    }),
  }));

  const getHeatColor = (pct: number | null) => {
    if (pct === null) return "bg-slate-100 dark:bg-slate-800";
    if (pct === 0) return "bg-slate-200 dark:bg-slate-700";
    if (pct < 30) return "bg-red-200 dark:bg-red-900";
    if (pct < 60) return "bg-yellow-200 dark:bg-yellow-900";
    if (pct < 90) return "bg-green-200 dark:bg-green-900";
    if (pct <= 100) return "bg-green-400 dark:bg-green-700";
    return "bg-purple-300 dark:bg-purple-800";
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Utilization"
        description="Track employee utilization across projects"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <StatCard
          title="Avg Utilization"
          value={`${avgUtilization}%`}
          icon={<BarChart3 size={24} />}
          trend={{ value: 3, label: "vs last week" }}
        />
        <StatCard
          title="Under-Utilized"
          value={underUtilized.length}
          subtitle="< 50% for 2+ weeks"
          icon={<TrendingDown size={24} />}
        />
        <StatCard
          title="On Bench"
          value={benchEmployees.length}
          icon={<Users size={24} />}
        />
        <StatCard
          title="Over-Allocated"
          value={mockEmployees.filter((e) => e.allocation_percent > 100).length}
          icon={<AlertTriangle size={24} />}
        />
      </div>

      {/* Filters */}
      <FilterBar
        filters={[
          {
            key: "range",
            label: "This Week",
            options: [
              { label: "This Week", value: "week" },
              { label: "This Month", value: "month" },
              { label: "Last 4 Weeks", value: "4weeks" },
            ],
            value: dateRange,
            onChange: setDateRange,
          },
        ]}
      />

      {/* Heatmap */}
      <Card>
        <CardTitle>Utilization Heatmap</CardTitle>
        <CardContent className="mt-4 overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="px-3 py-2 text-left text-xs font-semibold text-slate-500">Employee</th>
                {weeks.map((w) => (
                  <th key={w} className="px-3 py-2 text-center text-xs font-semibold text-slate-500">{w}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {heatmapData.map(({ employee: emp, weeks: weekData }) => (
                <tr key={emp.id}>
                  <td className="px-3 py-2">
                    <Link href={`/employees/${emp.id}`} className="flex items-center gap-2 hover:underline">
                      <Avatar name={emp.name} size="sm" />
                      <div>
                        <p className="text-sm font-medium">{emp.name}</p>
                        <p className="text-xs text-slate-500">{emp.title}</p>
                      </div>
                    </Link>
                  </td>
                  {weekData.map((pct, wi) => (
                    <td key={wi} className="px-3 py-2 text-center">
                      <div
                        className={`mx-auto flex h-10 w-16 items-center justify-center rounded-lg text-xs font-medium ${getHeatColor(pct)}`}
                      >
                        {pct !== null ? `${pct}%` : "—"}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Under-utilization List */}
      <Card>
        <CardTitle>Under-Utilized Employees</CardTitle>
        <CardContent className="mt-4 space-y-3">
          {underUtilized.map((emp) => (
            <Link key={emp.id} href={`/employees/${emp.id}`}>
              <div className="flex items-center justify-between rounded-lg border border-slate-100 p-3 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
                <div className="flex items-center gap-3">
                  <Avatar name={emp.name} size="sm" />
                  <div>
                    <p className="text-sm font-medium">{emp.name}</p>
                    <p className="text-xs text-slate-500">{emp.title} · {emp.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-red-600">{emp.utilization_percent}%</span>
                  <StatusBadge status={emp.status} />
                </div>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>

      {/* Trend Chart Placeholder */}
      <Card>
        <CardTitle>Utilization Trend — Actual vs Allocated</CardTitle>
        <CardContent className="mt-4">
          <div className="flex h-64 items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-800">
            <div className="text-center">
              <BarChart3 size={48} className="mx-auto text-slate-300" />
              <p className="mt-2 text-sm text-slate-500">Chart visualization will be connected to live data</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
