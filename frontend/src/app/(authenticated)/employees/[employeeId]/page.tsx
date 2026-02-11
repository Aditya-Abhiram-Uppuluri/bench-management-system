"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Tabs } from "@/components/ui/tabs";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { StatusBadge, AlertSeverityBadge } from "@/components/ui/badges";
import { SkillChip } from "@/components/ui/skill-chip";
import { AllocationMeter } from "@/components/ui/allocation-meter";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { mockEmployees, mockAllocations, mockAlerts, mockTimesheets } from "@/lib/mock-data";
import { CalendarRange, Sparkles, ArrowLeft, Mail, MapPin, Building2, Calendar, CheckCircle, XCircle } from "lucide-react";

export default function EmployeeProfilePage({ params }: { params: Promise<{ employeeId: string }> }) {
  const { employeeId } = use(params);
  const employee = mockEmployees.find((e) => e.id === employeeId);

  if (!employee) return notFound();

  const employeeAllocations = mockAllocations.filter((a) => a.employee_id === employeeId);
  const employeeAlerts = mockAlerts.filter((a) => a.employee_id === employeeId);
  const employeeTimesheets = mockTimesheets.filter((t) => t.employee_id === employeeId);

  const tabs = [
    {
      id: "overview",
      label: "Overview",
      content: (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card>
              <p className="text-sm text-slate-500">Current Allocation</p>
              <p className="mt-1 text-2xl font-bold">{employee.allocation_percent}%</p>
              <div className="mt-2">
                <AllocationMeter percent={employee.allocation_percent} />
              </div>
            </Card>
            <Card>
              <p className="text-sm text-slate-500">Utilization (4wk avg)</p>
              <p className="mt-1 text-2xl font-bold">{employee.utilization_percent}%</p>
            </Card>
            <Card>
              <p className="text-sm text-slate-500">Status</p>
              <div className="mt-2">
                <StatusBadge status={employee.status} />
              </div>
            </Card>
          </div>

          {/* Current Projects */}
          <Card>
            <CardTitle>Current Projects</CardTitle>
            <CardContent className="mt-4">
              {employeeAllocations.length === 0 ? (
                <p className="text-sm text-slate-500">No active allocations</p>
              ) : (
                <div className="space-y-3">
                  {employeeAllocations.map((alloc) => (
                    <div key={alloc.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3 dark:border-slate-700">
                      <div>
                        <Link href={`/projects/${alloc.project_id}`} className="text-sm font-medium text-blue-600 hover:underline">
                          {alloc.project_name}
                        </Link>
                        <p className="text-xs text-slate-500">
                          {new Date(alloc.start_date).toLocaleDateString()} — {new Date(alloc.end_date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold">{alloc.percent}%</span>
                        {alloc.acknowledged ? (
                          <CheckCircle size={14} className="ml-2 inline text-green-500" />
                        ) : (
                          <XCircle size={14} className="ml-2 inline text-yellow-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Alerts */}
          {employeeAlerts.length > 0 && (
            <Card>
              <CardTitle>Recent Alerts</CardTitle>
              <CardContent className="mt-4 space-y-2">
                {employeeAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-start gap-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                    <AlertSeverityBadge severity={alert.severity} />
                    <div>
                      <p className="text-sm font-medium">{alert.title}</p>
                      <p className="text-xs text-slate-500">{alert.message}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      ),
    },
    {
      id: "skills",
      label: "Skills",
      content: (
        <Card>
          <div className="flex items-center justify-between">
            <CardTitle>Skills & Proficiency</CardTitle>
            <Button variant="outline" size="sm">Add Skill</Button>
          </div>
          <CardContent className="mt-4">
            <DataTable
              columns={[
                { key: "skill_name", header: "Skill", render: (row) => <SkillChip name={String(row.skill_name)} proficiency={Number(row.proficiency)} /> },
                { key: "proficiency", header: "Proficiency", render: (row) => (
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div key={n} className={`h-2 w-6 rounded-full ${n <= Number(row.proficiency) ? "bg-blue-500" : "bg-slate-200 dark:bg-slate-700"}`} />
                    ))}
                    <span className="ml-2 text-sm font-medium">{String(row.proficiency)}/5</span>
                  </div>
                )},
                { key: "last_updated", header: "Last Updated", render: (row) => <span className="text-slate-500">{new Date(String(row.last_updated)).toLocaleDateString()}</span> },
                { key: "endorsed", header: "Endorsed", render: (row) => (
                  row.endorsed
                    ? <span className="inline-flex items-center gap-1 text-green-600"><CheckCircle size={14} /> Yes</span>
                    : <Button variant="outline" size="sm">Endorse</Button>
                )},
              ]}
              data={employee.skills as unknown as Record<string, unknown>[]}
              keyField="id"
            />
          </CardContent>
        </Card>
      ),
    },
    {
      id: "allocation-history",
      label: "Allocation History",
      content: (
        <Card>
          <CardTitle>Allocation History</CardTitle>
          <CardContent className="mt-4">
            <div className="relative border-l-2 border-slate-200 pl-6 dark:border-slate-700">
              {employeeAllocations.map((alloc, idx) => (
                <div key={alloc.id} className="relative mb-6 last:mb-0">
                  <div className="absolute -left-[31px] top-0.5 h-4 w-4 rounded-full border-2 border-blue-500 bg-white dark:bg-slate-900" />
                  <div className="rounded-lg border border-slate-100 p-4 dark:border-slate-700">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{alloc.project_name}</h4>
                      <span className="text-lg font-bold">{alloc.percent}%</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">
                      {new Date(alloc.start_date).toLocaleDateString()} — {new Date(alloc.end_date).toLocaleDateString()}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        alloc.status === "active" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"
                      }`}>
                        {alloc.status}
                      </span>
                      {alloc.acknowledged ? (
                        <span className="text-xs text-green-600">Acknowledged</span>
                      ) : (
                        <span className="text-xs text-yellow-600">Pending acknowledgement</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {employeeAllocations.length === 0 && (
                <p className="text-sm text-slate-500">No allocation history</p>
              )}
            </div>
          </CardContent>
        </Card>
      ),
    },
    {
      id: "timesheets",
      label: "Timesheets",
      content: (
        <Card>
          <CardTitle>Timesheets</CardTitle>
          <CardContent className="mt-4">
            {employeeTimesheets.length === 0 ? (
              <p className="text-sm text-slate-500">No timesheet entries</p>
            ) : (
              <DataTable
                columns={[
                  { key: "project_name", header: "Project" },
                  { key: "week_start", header: "Week", render: (row) => <span>{new Date(String(row.week_start)).toLocaleDateString()}</span> },
                  { key: "hours", header: "Hours", render: (row) => <span className="font-medium">{String(row.hours)}h</span> },
                ]}
                data={employeeTimesheets as unknown as Record<string, unknown>[]}
                keyField="id"
              />
            )}
          </CardContent>
        </Card>
      ),
    },
    {
      id: "performance",
      label: "Performance",
      content: (
        <Card>
          <CardTitle>Performance & Appraisals</CardTitle>
          <CardContent className="mt-4">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-full bg-slate-100 p-4 dark:bg-slate-800">
                <Calendar size={32} className="text-slate-400" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-slate-700 dark:text-slate-300">Coming Soon</h3>
              <p className="mt-1 text-sm text-slate-500">Performance and appraisal tracking will be available in a future update.</p>
            </div>
          </CardContent>
        </Card>
      ),
    },
    {
      id: "documents",
      label: "Documents",
      content: (
        <Card>
          <CardTitle>Documents</CardTitle>
          <CardContent className="mt-4">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Button variant="outline">Upload Resume</Button>
              <p className="mt-3 text-sm text-slate-500">Upload employee resume for profile parsing (coming soon).</p>
            </div>
          </CardContent>
        </Card>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link href="/employees" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700">
        <ArrowLeft size={16} /> Back to Employees
      </Link>

      {/* Profile Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={employee.name} size="lg" />
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">{employee.name}</h1>
                <StatusBadge status={employee.status} />
              </div>
              <p className="text-sm text-slate-500">{employee.title}</p>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Mail size={12} /> {employee.email}</span>
                <span className="flex items-center gap-1"><MapPin size={12} /> {employee.location}</span>
                <span className="flex items-center gap-1"><Building2 size={12} /> {employee.department}</span>
                <span>ID: {employee.associate_id}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link href={`/allocation?employee=${employee.id}`}>
              <Button variant="outline" size="sm">
                <CalendarRange size={16} /> Allocate
              </Button>
            </Link>
            <Link href={`/recommendations?employee=${employee.id}`}>
              <Button size="sm">
                <Sparkles size={16} /> Recommend
              </Button>
            </Link>
          </div>
        </div>

        {/* Allocation meter */}
        <div className="mt-4 max-w-md">
          <p className="mb-1 text-xs text-slate-500">Current Allocation</p>
          <AllocationMeter percent={employee.allocation_percent} size="lg" />
        </div>
      </div>

      {/* Tabbed content */}
      <Tabs tabs={tabs} />
    </div>
  );
}
