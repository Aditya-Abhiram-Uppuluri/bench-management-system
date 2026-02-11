"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { FilterBar } from "@/components/ui/filter-bar";
import { DataTable } from "@/components/ui/data-table";
import { SkillChip } from "@/components/ui/skill-chip";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/form";
import { mockSkills, mockEmployees } from "@/lib/mock-data";
import { Plus, Edit2, Trash2, Merge, Save } from "lucide-react";

export default function SkillsLibraryPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const categories = [...new Set(mockSkills.map((s) => s.category))];

  const filtered = mockSkills.filter((s) => {
    const matchesSearch = !search || s.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !categoryFilter || s.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Count employees per skill
  const skillsWithCounts = filtered.map((skill) => {
    const count = mockEmployees.filter((e) =>
      e.skills.some((s) => s.skill_id === skill.id)
    ).length;
    return { ...skill, employee_count: count };
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Skills Library"
        description="Manage the organization's skills taxonomy"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Merge size={16} /> Merge Duplicates
            </Button>
            <Button size="sm" onClick={() => setShowAddForm(!showAddForm)}>
              <Plus size={16} /> Add Skill
            </Button>
          </div>
        }
      />

      {/* Add Skill Form */}
      {showAddForm && (
        <Card className="border-blue-200 dark:border-blue-800">
          <CardTitle>Add New Skill</CardTitle>
          <CardContent className="mt-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <Label>Skill Name</Label>
                <Input placeholder="e.g., React Native" />
              </div>
              <div>
                <Label>Category</Label>
                <Select>
                  <option value="">Select category...</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                  <option value="__new">+ New Category</option>
                </Select>
              </div>
              <div>
                <Label>Description</Label>
                <Input placeholder="Optional description" />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button size="sm"><Save size={14} /> Save</Button>
              <Button variant="ghost" size="sm" onClick={() => setShowAddForm(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <FilterBar
        searchPlaceholder="Search skills..."
        searchValue={search}
        onSearchChange={setSearch}
        filters={[
          {
            key: "category",
            label: "All Categories",
            options: categories.map((c) => ({ label: c, value: c })),
            value: categoryFilter,
            onChange: setCategoryFilter,
          },
        ]}
      />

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
            key: "actions",
            header: "",
            render: () => (
              <div className="flex gap-1">
                <button className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-700">
                  <Edit2 size={14} />
                </button>
                <button className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-600 dark:hover:bg-slate-700">
                  <Trash2 size={14} />
                </button>
              </div>
            ),
          },
        ]}
        data={skillsWithCounts as unknown as Record<string, unknown>[]}
        keyField="id"
      />
    </div>
  );
}
