"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Tabs } from "@/components/ui/tabs";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { FilterBar } from "@/components/ui/filter-bar";
import { AllocationMeter } from "@/components/ui/allocation-meter";
import { SkillChip } from "@/components/ui/skill-chip";
import { mockAllocationMatrix, mockUtilization, mockSkills, mockEmployees } from "@/lib/mock-data";
import { Download, FileBarChart } from "lucide-react";

export default function ReportsPage() {
  const tabs = [
    {
      id: "allocation",
      label: "Allocation Matrix",
      content: <AllocationMatrixReport />,
    },
    {
      id: "utilization",
      label: "Utilization Report",
      content: <UtilizationReport />,
    },
    {
      id: "skills",
      label: "Skills Coverage",
      content: <SkillsCoverageReport />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Generate and export reports"
        actions={
          <Button variant="outline" size="sm">
            <Download size={16} /> Export
          </Button>
        }
      />
      <Tabs tabs={tabs} />
    </div>
  );
}

function AllocationMatrixReport() {
  return (
    <Card>
      <CardTitle>Allocation Matrix — Employee × Projects</CardTitle>
      <CardContent className="mt-4">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Employee</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Projects</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {mockAllocationMatrix.map((row) => (
                <tr key={row.employee_id}>
                  <td className="px-4 py-3 text-sm font-medium">{row.employee_name}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      {row.projects.length === 0 ? (
                        <span className="text-xs text-slate-400">No allocations</span>
                      ) : (
                        row.projects.map((p) => (
                          <span key={p.project_id} className="inline-flex items-center rounded-lg bg-slate-100 px-2 py-1 text-xs dark:bg-slate-700">
                            {p.project_name}: <strong className="ml-1">{p.percent}%</strong>
                          </span>
                        ))
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="w-24">
                      <AllocationMeter percent={row.total_allocation} size="sm" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

function UtilizationReport() {
  const latestWeek = mockUtilization.filter((u) => u.week_start === "2026-02-03");

  return (
    <Card>
      <CardTitle>Weekly Utilization Report</CardTitle>
      <CardContent className="mt-4">
        <DataTable
          columns={[
            { key: "employee_name", header: "Employee" },
            {
              key: "allocated_hours",
              header: "Allocated Hours",
              render: (row) => <span className="font-medium">{String(row.allocated_hours)}h</span>,
            },
            {
              key: "actual_hours",
              header: "Actual Hours",
              render: (row) => <span className="font-medium">{String(row.actual_hours)}h</span>,
            },
            {
              key: "utilization_percent",
              header: "Utilization %",
              render: (row) => {
                const pct = Number(row.utilization_percent);
                return (
                  <span className={`font-medium ${pct < 50 ? "text-red-600" : pct < 80 ? "text-yellow-600" : "text-green-600"}`}>
                    {pct}%
                  </span>
                );
              },
            },
            {
              key: "project_breakdown",
              header: "Projects",
              render: (row) => {
                const breakdown = row.project_breakdown as unknown as { project_name: string; hours: number }[];
                return (
                  <div className="flex flex-wrap gap-1">
                    {breakdown?.map((b) => (
                      <span key={b.project_name} className="text-xs bg-slate-100 rounded px-1.5 py-0.5 dark:bg-slate-700">
                        {b.project_name}: {b.hours}h
                      </span>
                    ))}
                  </div>
                );
              },
            },
          ]}
          data={latestWeek as unknown as Record<string, unknown>[]}
          keyField="employee_id"
        />
      </CardContent>
    </Card>
  );
}

function SkillsCoverageReport() {
  // Build skill distribution
  const skillDistribution = mockSkills.map((skill) => {
    const employees = mockEmployees.filter((e) =>
      e.skills.some((s) => s.skill_id === skill.id)
    );
    const avgProficiency = employees.length
      ? employees.reduce((sum, e) => {
          const s = e.skills.find((s) => s.skill_id === skill.id);
          return sum + (s?.proficiency || 0);
        }, 0) / employees.length
      : 0;
    return {
      id: skill.id,
      name: skill.name,
      category: skill.category,
      employee_count: employees.length,
      avg_proficiency: Math.round(avgProficiency * 10) / 10,
    };
  }).sort((a, b) => b.employee_count - a.employee_count);

  return (
    <Card>
      <CardTitle>Skills Coverage Across Organization</CardTitle>
      <CardContent className="mt-4">
        <DataTable
          columns={[
            {
              key: "name",
              header: "Skill",
              render: (row) => <SkillChip name={String(row.name)} />,
            },
            { key: "category", header: "Category" },
            {
              key: "employee_count",
              header: "Employees",
              render: (row) => <span className="font-medium">{String(row.employee_count)}</span>,
            },
            {
              key: "avg_proficiency",
              header: "Avg Proficiency",
              render: (row) => {
                const avg = Number(row.avg_proficiency);
                return (
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div key={n} className={`h-2 w-4 rounded-full ${n <= Math.round(avg) ? "bg-blue-500" : "bg-slate-200 dark:bg-slate-700"}`} />
                    ))}
                    <span className="ml-1 text-sm">{avg}</span>
                  </div>
                );
              },
            },
          ]}
          data={skillDistribution as unknown as Record<string, unknown>[]}
          keyField="id"
        />
      </CardContent>
    </Card>
  );
}
