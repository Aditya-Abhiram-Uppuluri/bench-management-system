"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Tabs } from "@/components/ui/tabs";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { ProjectStatusBadge, PriorityBadge } from "@/components/ui/badges";
import { AllocationMeter } from "@/components/ui/allocation-meter";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { mockProjects, mockAllocations, mockDemands, mockEmployees, mockTimesheets } from "@/lib/mock-data";
import { ArrowLeft, Plus, Sparkles, UserPlus, Calendar } from "lucide-react";

export default function ProjectDetailPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = use(params);
  const project = mockProjects.find((p) => p.id === projectId);

  if (!project) return notFound();

  const projectAllocations = mockAllocations.filter((a) => a.project_id === projectId);
  const projectDemands = mockDemands.filter((d) => d.project_id === projectId);
  const projectTimesheets = mockTimesheets.filter((t) => t.project_id === projectId);

  // Get employee details for allocations
  const teamMembers = projectAllocations.map((alloc) => {
    const emp = mockEmployees.find((e) => e.id === alloc.employee_id);
    return { ...alloc, employee: emp };
  });

  const tabs = [
    {
      id: "overview",
      label: "Overview",
      content: (
        <div className="space-y-6">
          {/* Project Info */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card>
              <p className="text-sm text-slate-500">Team Size</p>
              <p className="mt-1 text-2xl font-bold">{teamMembers.length}</p>
            </Card>
            <Card>
              <p className="text-sm text-slate-500">Avg Utilization</p>
              <p className="mt-1 text-2xl font-bold">{project.utilization_avg}%</p>
            </Card>
            <Card>
              <p className="text-sm text-slate-500">Open Demands</p>
              <p className="mt-1 text-2xl font-bold">{projectDemands.filter((d) => d.status === "open").length}</p>
            </Card>
          </div>

          {/* Team Members */}
          <Card>
            <div className="flex items-center justify-between">
              <CardTitle>Team Members</CardTitle>
              <Button variant="outline" size="sm"><UserPlus size={14} /> Add Member</Button>
            </div>
            <CardContent className="mt-4 space-y-3">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <Avatar name={member.employee?.name || "Unknown"} size="sm" />
                    <div>
                      <Link href={`/employees/${member.employee_id}`} className="text-sm font-medium text-blue-600 hover:underline">
                        {member.employee?.name}
                      </Link>
                      <p className="text-xs text-slate-500">{member.employee?.title}</p>
                    </div>
                  </div>
                  <div className="w-32">
                    <AllocationMeter percent={member.percent} size="sm" />
                  </div>
                </div>
              ))}
              {teamMembers.length === 0 && <p className="text-sm text-slate-500">No team members yet.</p>}
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      id: "demands",
      label: "Demands / Roles",
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Open Demands</h3>
            <Button size="sm"><Plus size={14} /> Create Demand</Button>
          </div>
          {projectDemands.length === 0 ? (
            <Card><CardContent><p className="text-sm text-slate-500 py-8 text-center">No demands for this project.</p></CardContent></Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {projectDemands.map((demand) => (
                <Card key={demand.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100">{demand.role_name}</h4>
                      <p className="mt-1 text-sm text-slate-500">{demand.requirements}</p>
                    </div>
                    <PriorityBadge priority={demand.priority} />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(demand.start_date).toLocaleDateString()} — {new Date(demand.end_date).toLocaleDateString()}</span>
                    <span>Headcount: <strong>{demand.headcount}</strong></span>
                    <span className={`capitalize font-medium ${demand.status === "open" ? "text-blue-600" : demand.status === "filled" ? "text-green-600" : "text-yellow-600"}`}>
                      {demand.status.replace("_", " ")}
                    </span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Link href={`/recommendations?demand=${demand.id}`}>
                      <Button variant="outline" size="sm"><Sparkles size={14} /> Recommend</Button>
                    </Link>
                    <Button variant="ghost" size="sm">Shortlist</Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "allocation-matrix",
      label: "Allocation Matrix",
      content: (
        <Card>
          <CardTitle>Allocation Matrix</CardTitle>
          <CardContent className="mt-4">
            <DataTable
              columns={[
                {
                  key: "employee",
                  header: "Employee",
                  render: (row) => (
                    <div className="flex items-center gap-2">
                      <Avatar name={String(row.employee_name)} size="sm" />
                      <span className="font-medium">{String(row.employee_name)}</span>
                    </div>
                  ),
                },
                {
                  key: "percent",
                  header: "Allocation %",
                  render: (row) => (
                    <div className="w-28">
                      <AllocationMeter percent={Number(row.percent)} size="sm" />
                    </div>
                  ),
                },
                {
                  key: "start_date",
                  header: "Start",
                  render: (row) => <span className="text-slate-500">{new Date(String(row.start_date)).toLocaleDateString()}</span>,
                },
                {
                  key: "end_date",
                  header: "End",
                  render: (row) => <span className="text-slate-500">{new Date(String(row.end_date)).toLocaleDateString()}</span>,
                },
              ]}
              data={teamMembers.map((m) => ({
                id: m.id,
                employee_name: m.employee?.name || "Unknown",
                percent: m.percent,
                start_date: m.start_date,
                end_date: m.end_date,
              })) as unknown as Record<string, unknown>[]}
              keyField="id"
            />
          </CardContent>
        </Card>
      ),
    },
    {
      id: "timesheets",
      label: "Timesheets",
      content: (
        <Card>
          <CardTitle>Project Timesheets</CardTitle>
          <CardContent className="mt-4">
            {projectTimesheets.length === 0 ? (
              <p className="text-sm text-slate-500">No timesheet entries.</p>
            ) : (
              <DataTable
                columns={[
                  {
                    key: "employee",
                    header: "Employee",
                    render: (row) => {
                      const emp = mockEmployees.find((e) => e.id === String(row.employee_id));
                      return <span className="font-medium">{emp?.name || "Unknown"}</span>;
                    },
                  },
                  { key: "week_start", header: "Week", render: (row) => <span>{new Date(String(row.week_start)).toLocaleDateString()}</span> },
                  { key: "hours", header: "Hours", render: (row) => <span className="font-medium">{String(row.hours)}h</span> },
                ]}
                data={projectTimesheets as unknown as Record<string, unknown>[]}
                keyField="id"
              />
            )}
          </CardContent>
        </Card>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <Link href="/projects" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700">
        <ArrowLeft size={16} /> Back to Projects
      </Link>

      {/* Project Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">{project.name}</h1>
              <ProjectStatusBadge status={project.status} />
            </div>
            <p className="mt-1 text-sm text-slate-500">{project.client}</p>
            <p className="mt-1 text-xs text-slate-400">
              {new Date(project.start_date).toLocaleDateString()} — {new Date(project.end_date).toLocaleDateString()}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Plus size={14} /> Create Demand
            </Button>
          </div>
        </div>
      </div>

      <Tabs tabs={tabs} />
    </div>
  );
}
