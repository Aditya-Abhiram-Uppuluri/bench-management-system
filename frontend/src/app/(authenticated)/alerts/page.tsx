"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { FilterBar } from "@/components/ui/filter-bar";
import { Button } from "@/components/ui/button";
import { AlertSeverityBadge } from "@/components/ui/badges";
import { mockAlerts } from "@/lib/mock-data";
import { CheckCircle, ExternalLink, Settings, Bell } from "lucide-react";

export default function AlertsPage() {
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = mockAlerts.filter((a) => {
    const matchesType = !typeFilter || a.type === typeFilter;
    const matchesStatus = !statusFilter ||
      (statusFilter === "resolved" && a.resolved) ||
      (statusFilter === "unresolved" && !a.resolved);
    return matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Alerts"
        description="View and manage system alerts"
        actions={
          <Link href="/rules">
            <Button variant="outline" size="sm">
              <Settings size={16} /> Alert Rules
            </Button>
          </Link>
        }
      />

      <FilterBar
        filters={[
          {
            key: "type",
            label: "All Types",
            options: [
              { label: "Low Utilization", value: "low_utilization" },
              { label: "Bench", value: "bench" },
              { label: "Over-Allocation", value: "over_allocation" },
              { label: "Open Demand", value: "demand_open" },
              { label: "Allocation Change", value: "allocation_change" },
            ],
            value: typeFilter,
            onChange: setTypeFilter,
          },
          {
            key: "status",
            label: "All Status",
            options: [
              { label: "Unresolved", value: "unresolved" },
              { label: "Resolved", value: "resolved" },
            ],
            value: statusFilter,
            onChange: setStatusFilter,
          },
        ]}
      />

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <Card>
            <CardContent>
              <div className="py-12 text-center">
                <Bell size={48} className="mx-auto text-slate-300" />
                <p className="mt-4 text-lg font-medium text-slate-700 dark:text-slate-300">No alerts</p>
                <p className="mt-1 text-sm text-slate-500">No alerts match your current filters.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          filtered.map((alert) => (
            <Card key={alert.id} className={alert.resolved ? "opacity-60" : ""}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <AlertSeverityBadge severity={alert.severity} />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100">{alert.title}</h3>
                    <p className="mt-0.5 text-sm text-slate-500">{alert.message}</p>
                    <div className="mt-2 flex items-center gap-3 text-xs text-slate-400">
                      <span>{new Date(alert.created_at).toLocaleDateString()}</span>
                      <span className="capitalize">{alert.type.replace("_", " ")}</span>
                      {alert.resolved && <span className="text-green-600 font-medium">Resolved</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {alert.employee_id && (
                    <Link href={`/employees/${alert.employee_id}`}>
                      <Button variant="ghost" size="sm">
                        <ExternalLink size={14} /> View Profile
                      </Button>
                    </Link>
                  )}
                  {!alert.resolved && (
                    <Button variant="outline" size="sm">
                      <CheckCircle size={14} /> Mark Resolved
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
