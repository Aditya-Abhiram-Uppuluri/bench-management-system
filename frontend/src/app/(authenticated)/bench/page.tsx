"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { FilterBar } from "@/components/ui/filter-bar";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/badges";
import { SkillChip } from "@/components/ui/skill-chip";
import { AllocationMeter } from "@/components/ui/allocation-meter";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { mockEmployees } from "@/lib/mock-data";
import { Employee } from "@/lib/types";
import { CalendarRange, MessageSquare, Sparkles, Download } from "lucide-react";

export default function BenchPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  const filtered = mockEmployees.filter((emp) => {
    const matchesSearch =
      !search ||
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.associate_id.toLowerCase().includes(search.toLowerCase()) ||
      emp.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || emp.status === statusFilter;
    const matchesLocation = !locationFilter || emp.location === locationFilter;
    return matchesSearch && matchesStatus && matchesLocation;
  });

  const locations = [...new Set(mockEmployees.map((e) => e.location))];

  const columns = [
    {
      key: "name",
      header: "Employee",
      render: (row: Employee) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div>
            <p className="font-medium text-slate-900 dark:text-slate-100">{row.name}</p>
            <p className="text-xs text-slate-500">{row.associate_id} · {row.location}</p>
          </div>
        </div>
      ),
    },
    {
      key: "title",
      header: "Title",
      render: (row: Employee) => <span className="text-slate-600 dark:text-slate-400">{row.title}</span>,
    },
    {
      key: "allocation_percent",
      header: "Allocation",
      render: (row: Employee) => (
        <div className="w-32">
          <AllocationMeter percent={row.allocation_percent} size="sm" />
        </div>
      ),
    },
    {
      key: "utilization_percent",
      header: "Utilization (4wk)",
      render: (row: Employee) => (
        <span className="text-sm font-medium">{row.utilization_percent}%</span>
      ),
    },
    {
      key: "skills",
      header: "Top Skills",
      render: (row: Employee) => (
        <div className="flex flex-wrap gap-1">
          {row.skills.slice(0, 3).map((s) => (
            <SkillChip key={s.id} name={s.skill_name} proficiency={s.proficiency} />
          ))}
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row: Employee) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      header: "",
      render: (row: Employee) => (
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => { e.stopPropagation(); router.push(`/allocation?employee=${row.id}`); }}
            className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-700"
            title="Allocate"
          >
            <CalendarRange size={16} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); router.push(`/recommendations?employee=${row.id}`); }}
            className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-emerald-600 dark:hover:bg-slate-700"
            title="Recommend"
          >
            <Sparkles size={16} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); }}
            className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-violet-600 dark:hover:bg-slate-700"
            title="Message"
          >
            <MessageSquare size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bench"
        description="Employees currently on bench or partially allocated"
        actions={
          <Button variant="outline" size="sm">
            <Download size={16} /> Export CSV
          </Button>
        }
      />

      <FilterBar
        searchPlaceholder="Search by name, ID, or title..."
        searchValue={search}
        onSearchChange={setSearch}
        filters={[
          {
            key: "status",
            label: "All Statuses",
            options: [
              { label: "Bench", value: "bench" },
              { label: "Partial", value: "partial" },
              { label: "Fully Allocated", value: "fully_allocated" },
              { label: "Over-Allocated", value: "over_allocated" },
            ],
            value: statusFilter,
            onChange: setStatusFilter,
          },
          {
            key: "location",
            label: "All Locations",
            options: locations.map((l) => ({ label: l, value: l })),
            value: locationFilter,
            onChange: setLocationFilter,
          },
        ]}
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyField="id"
        onRowClick={(row) => router.push(`/employees/${row.id}`)}
        emptyMessage="No employees matching your filters."
      />
    </div>
  );
}
