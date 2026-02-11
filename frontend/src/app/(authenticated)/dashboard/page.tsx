"use client";

import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, AlertSeverityBadge } from "@/components/ui/badges";
import { Avatar } from "@/components/ui/avatar";
import { mockEmployees, mockAlerts, mockAllocationChanges, mockDemands } from "@/lib/mock-data";
import {
  Users, UserCheck, UserX, AlertTriangle, TrendingUp,
  FolderOpen, Plus, Sparkles, CalendarRange,
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const totalEmployees = mockEmployees.length;
  const benchCount = mockEmployees.filter((e) => e.status === "bench").length;
  const overAllocated = mockEmployees.filter((e) => e.status === "over_allocated").length;
  const underUtilized = mockEmployees.filter((e) => e.utilization_percent < 50).length;
  const avgUtilization = Math.round(
    mockEmployees.reduce((sum, e) => sum + e.utilization_percent, 0) / totalEmployees
  );
  const openDemands = mockDemands.filter((d) => d.status === "open" || d.status === "partially_filled").length;
  const unresolvedAlerts = mockAlerts.filter((a) => !a.resolved).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Overview of your bench management metrics"
        actions={
          <div className="flex gap-2">
            <Link href="/recommendations">
              <Button variant="outline" size="sm">
                <Sparkles size={16} />
                Recommend Candidates
              </Button>
            </Link>
            <Link href="/allocation">
              <Button size="sm">
                <CalendarRange size={16} />
                Allocate Resources
              </Button>
            </Link>
          </div>
        }
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Headcount"
          value={totalEmployees}
          subtitle="Active employees"
          icon={<Users size={24} />}
        />
        <StatCard
          title="On Bench"
          value={benchCount}
          subtitle={`${Math.round((benchCount / totalEmployees) * 100)}% of headcount`}
          icon={<UserX size={24} />}
          className={benchCount > 0 ? "border-red-200 dark:border-red-800" : ""}
        />
        <StatCard
          title="Avg Utilization"
          value={`${avgUtilization}%`}
          subtitle="This week"
          icon={<TrendingUp size={24} />}
          trend={{ value: 3, label: "vs last week" }}
        />
        <StatCard
          title="Over-Allocated"
          value={overAllocated}
          subtitle="> 100% allocation"
          icon={<AlertTriangle size={24} />}
          className={overAllocated > 0 ? "border-purple-200 dark:border-purple-800" : ""}
        />
      </div>

      {/* Second row stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Under-Utilized"
          value={underUtilized}
          subtitle="< 50% utilization for 2+ weeks"
          icon={<UserCheck size={24} />}
        />
        <StatCard
          title="Open Demands"
          value={openDemands}
          subtitle="Roles needing candidates"
          icon={<FolderOpen size={24} />}
          onClick={() => {}}
        />
        <StatCard
          title="Active Alerts"
          value={unresolvedAlerts}
          subtitle="Unresolved issues"
          icon={<AlertTriangle size={24} />}
          className={unresolvedAlerts > 0 ? "border-yellow-200 dark:border-yellow-800" : ""}
        />
      </div>

      {/* Bottom Section: Recent changes + Alerts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Allocation Changes */}
        <Card>
          <CardTitle>Recent Allocation Changes</CardTitle>
          <CardContent className="mt-4 space-y-3">
            {mockAllocationChanges.map((change) => (
              <div
                key={change.id}
                className="flex items-center gap-3 rounded-lg border border-slate-100 p-3 dark:border-slate-700"
              >
                <Avatar name={change.employee_name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                    {change.employee_name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {change.project_name}: {change.old_percent}% → {change.new_percent}%
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-slate-400">{new Date(change.changed_at).toLocaleDateString()}</p>
                  {!change.acknowledged && (
                    <span className="text-[10px] font-medium text-yellow-600">Pending</span>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Alerts Summary */}
        <Card>
          <div className="flex items-center justify-between">
            <CardTitle>Alerts</CardTitle>
            <Link href="/alerts">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          <CardContent className="mt-4 space-y-3">
            {mockAlerts.slice(0, 5).map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 rounded-lg border border-slate-100 p-3 dark:border-slate-700"
              >
                <AlertSeverityBadge severity={alert.severity} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {alert.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {alert.message}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Bench Employees Quick View */}
      <Card>
        <div className="flex items-center justify-between">
          <CardTitle>Bench Employees</CardTitle>
          <Link href="/bench">
            <Button variant="ghost" size="sm">View All</Button>
          </Link>
        </div>
        <CardContent className="mt-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mockEmployees
              .filter((e) => e.status === "bench" || e.status === "partial")
              .slice(0, 6)
              .map((emp) => (
                <Link key={emp.id} href={`/employees/${emp.id}`}>
                  <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 hover:bg-slate-50 transition-colors dark:border-slate-700 dark:hover:bg-slate-800">
                    <Avatar name={emp.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{emp.name}</p>
                      <p className="text-xs text-slate-500 truncate">{emp.title}</p>
                    </div>
                    <StatusBadge status={emp.status} />
                  </div>
                </Link>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
