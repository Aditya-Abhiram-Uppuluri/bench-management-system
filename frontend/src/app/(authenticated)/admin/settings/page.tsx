"use client";

import { PageHeader } from "@/components/ui/page-header";
import { Tabs } from "@/components/ui/tabs";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form";
import { Save, Building2, Clock, Calendar, Link2, Shield } from "lucide-react";
import Link from "next/link";

export default function AdminSettingsPage() {
  const tabs = [
    {
      id: "tenant",
      label: "Tenant Settings",
      icon: <Building2 size={16} />,
      content: (
        <div className="space-y-6">
          <Card>
            <CardTitle>Company Profile</CardTitle>
            <CardContent className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label>Company Name</Label>
                  <Input defaultValue="Acme Corp" />
                </div>
                <div>
                  <Label>Domain</Label>
                  <Input defaultValue="acme.com" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardTitle>Working Hours Defaults</CardTitle>
            <CardContent className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <Label>Hours per Week</Label>
                  <Input type="number" defaultValue="40" />
                </div>
                <div>
                  <Label>Working Days</Label>
                  <Input defaultValue="Mon-Fri" />
                </div>
                <div>
                  <Label>Timezone</Label>
                  <Input defaultValue="America/New_York" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardTitle>Holidays</CardTitle>
            <CardContent className="mt-4">
              <div className="space-y-2">
                {[
                  { date: "2026-01-01", name: "New Year's Day" },
                  { date: "2026-01-19", name: "MLK Day" },
                  { date: "2026-02-16", name: "Presidents Day" },
                  { date: "2026-05-25", name: "Memorial Day" },
                  { date: "2026-07-04", name: "Independence Day" },
                ].map((h) => (
                  <div key={h.date} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800">
                    <span className="text-sm">{h.name}</span>
                    <span className="text-xs text-slate-500">{h.date}</span>
                  </div>
                ))}
              </div>
              <Button variant="outline" size="sm" className="mt-3">
                <Calendar size={14} /> Add Holiday
              </Button>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button><Save size={16} /> Save Settings</Button>
          </div>
        </div>
      ),
    },
    {
      id: "integrations",
      label: "Integrations",
      icon: <Link2 size={16} />,
      content: (
        <div className="space-y-4">
          {[
            { name: "Jira / Tempo Timesheets", description: "Import timesheets from Jira Tempo", connected: false },
            { name: "GitHub / GitLab", description: "Track developer activity and contributions", connected: false },
            { name: "HRMS", description: "Sync employee data from your HR system", connected: false },
            { name: "Slack / Microsoft Teams", description: "Send notifications and alerts", connected: false },
          ].map((integration) => (
            <Card key={integration.name}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100">{integration.name}</h3>
                  <p className="text-sm text-slate-500">{integration.description}</p>
                </div>
                <Button variant={integration.connected ? "secondary" : "outline"} size="sm" disabled>
                  {integration.connected ? "Connected" : "Coming Soon"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ),
    },
    {
      id: "rbac",
      label: "Roles & Permissions",
      icon: <Shield size={16} />,
      content: (
        <div className="space-y-6">
          <p className="text-sm text-slate-500">
            Configure role-based access controls. <Link href="/admin/rbac" className="text-blue-600 hover:underline">Open full RBAC manager →</Link>
          </p>
          {[
            {
              role: "Admin",
              permissions: ["Full access", "Manage users", "Configure settings", "View all reports", "Manage skills library"],
              color: "border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800",
            },
            {
              role: "Manager",
              permissions: ["View team data", "Allocate resources", "Manage demands", "Send messages", "Endorse skills"],
              color: "border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800",
            },
            {
              role: "Employee",
              permissions: ["View own profile", "Update own skills", "Acknowledge allocations", "View timesheets"],
              color: "border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800",
            },
          ].map((r) => (
            <Card key={r.role} className={r.color}>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{r.role}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {r.permissions.map((p) => (
                  <span key={p} className="inline-flex items-center rounded-lg bg-white/80 px-2 py-1 text-xs font-medium dark:bg-slate-800">
                    {p}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage tenant configuration, integrations, and access controls" />
      <Tabs tabs={tabs} />
    </div>
  );
}
