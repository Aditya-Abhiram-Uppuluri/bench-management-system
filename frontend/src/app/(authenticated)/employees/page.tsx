"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { FilterBar } from "@/components/ui/filter-bar";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/badges";
import { AllocationMeter } from "@/components/ui/allocation-meter";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { mockEmployees } from "@/lib/mock-data";
import { Employee } from "@/lib/types";
import { Download, MessageSquare, Plus } from "lucide-react";

export default function EmployeesPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  const filtered = mockEmployees.filter((emp) => {
    const matchesSearch =
      !search ||
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase()) ||
      emp.associate_id.toLowerCase().includes(search.toLowerCase());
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
            <p className="text-xs text-slate-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    { key: "associate_id", header: "ID" },
    {
      key: "title",
      header: "Title",
      render: (row: Employee) => <span className="text-slate-600 dark:text-slate-400">{row.title}</span>,
    },
    { key: "location", header: "Location" },
    {
      key: "allocation_percent",
      header: "Allocation",
      render: (row: Employee) => (
        <div className="w-28">
          <AllocationMeter percent={row.allocation_percent} size="sm" />
        </div>
      ),
    },
    {
      key: "utilization_percent",
      header: "Utilization",
      render: (row: Employee) => <span className="font-medium">{row.utilization_percent}%</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (row: Employee) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employees"
        description="Manage all employees and their allocations"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <MessageSquare size={16} /> Bulk Message
            </Button>
            <Button variant="outline" size="sm">
              <Download size={16} /> Export CSV
            </Button>
          </div>
        }
      />

      <FilterBar
        searchPlaceholder="Search by name, email, or ID..."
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
        emptyMessage="No employees found."
      />
    </div>
  );
}
