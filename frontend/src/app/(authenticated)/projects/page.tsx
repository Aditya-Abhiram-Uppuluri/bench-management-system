"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { FilterBar } from "@/components/ui/filter-bar";
import { DataTable } from "@/components/ui/data-table";
import { ProjectStatusBadge } from "@/components/ui/badges";
import { Button } from "@/components/ui/button";
import { mockProjects } from "@/lib/mock-data";
import { Project } from "@/lib/types";
import { Plus } from "lucide-react";

export default function ProjectsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = mockProjects.filter((p) => {
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.client.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      key: "name",
      header: "Project",
      render: (row: Project) => (
        <div>
          <p className="font-medium text-slate-900 dark:text-slate-100">{row.name}</p>
          <p className="text-xs text-slate-500">{row.description}</p>
        </div>
      ),
    },
    { key: "client", header: "Client" },
    {
      key: "status",
      header: "Status",
      render: (row: Project) => <ProjectStatusBadge status={row.status} />,
    },
    {
      key: "dates",
      header: "Duration",
      render: (row: Project) => (
        <span className="text-sm text-slate-500">
          {new Date(row.start_date).toLocaleDateString("en-US", { month: "short", year: "numeric" })} — {new Date(row.end_date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
        </span>
      ),
    },
    {
      key: "team_size",
      header: "Team",
      render: (row: Project) => <span className="font-medium">{row.team_size}</span>,
    },
    {
      key: "utilization_avg",
      header: "Utilization",
      render: (row: Project) => (
        <span className={`font-medium ${row.utilization_avg < 50 ? "text-red-600" : row.utilization_avg < 80 ? "text-yellow-600" : "text-green-600"}`}>
          {row.utilization_avg}%
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (row: Project) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => { e.stopPropagation(); router.push(`/projects/${row.id}?tab=demands`); }}
        >
          <Plus size={14} /> Create Demand
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Manage projects, demands, and team allocations"
        actions={
          <Button size="sm">
            <Plus size={16} /> New Project
          </Button>
        }
      />

      <FilterBar
        searchPlaceholder="Search by project name or client..."
        searchValue={search}
        onSearchChange={setSearch}
        filters={[
          {
            key: "status",
            label: "All Statuses",
            options: [
              { label: "Active", value: "active" },
              { label: "Planned", value: "planned" },
              { label: "On Hold", value: "on_hold" },
              { label: "Completed", value: "completed" },
            ],
            value: statusFilter,
            onChange: setStatusFilter,
          },
        ]}
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyField="id"
        onRowClick={(row) => router.push(`/projects/${row.id}`)}
        emptyMessage="No projects found."
      />
    </div>
  );
}
