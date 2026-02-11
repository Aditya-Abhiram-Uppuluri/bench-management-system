"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Select, Label, Textarea } from "@/components/ui/form";
import { AllocationMeter } from "@/components/ui/allocation-meter";
import { Avatar } from "@/components/ui/avatar";
import { mockEmployees, mockAllocations, mockProjects } from "@/lib/mock-data";
import { Plus, Trash2, AlertTriangle, Save, Send, Inbox } from "lucide-react";

export default function AllocationPage() {
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [allocations, setAllocations] = useState<
    { projectId: string; percent: number; startDate: string; endDate: string }[]
  >([]);
  const [reason, setReason] = useState("");

  const employee = mockEmployees.find((e) => e.id === selectedEmployee);
  const existingAllocations = mockAllocations.filter((a) => a.employee_id === selectedEmployee);
  const totalAllocation = allocations.reduce((sum, a) => sum + a.percent, 0) +
    existingAllocations.reduce((sum, a) => sum + a.percent, 0);

  const addAllocation = () => {
    setAllocations([
      ...allocations,
      { projectId: "", percent: 0, startDate: "", endDate: "" },
    ]);
  };

  const removeAllocation = (index: number) => {
    setAllocations(allocations.filter((_, i) => i !== index));
  };

  const updateAllocation = (index: number, field: string, value: string | number) => {
    const updated = [...allocations];
    updated[index] = { ...updated[index], [field]: value };
    setAllocations(updated);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Allocation Planner"
        description="Manage employee-to-project allocations"
        actions={
          <Link href="/allocation/inbox">
            <Button variant="outline" size="sm">
              <Inbox size={16} /> Acknowledgement Inbox
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-6">
          {/* Employee Selector */}
          <Card>
            <CardTitle>Select Employee</CardTitle>
            <CardContent className="mt-4">
              <Select value={selectedEmployee} onChange={(e) => setSelectedEmployee(e.target.value)}>
                <option value="">Choose an employee...</option>
                {mockEmployees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name} ({emp.associate_id}) — {emp.allocation_percent}% allocated
                  </option>
                ))}
              </Select>
            </CardContent>
          </Card>

          {/* Existing Allocations */}
          {employee && existingAllocations.length > 0 && (
            <Card>
              <CardTitle>Current Allocations</CardTitle>
              <CardContent className="mt-4 space-y-3">
                {existingAllocations.map((alloc) => (
                  <div key={alloc.id} className="flex items-center justify-between rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                    <div>
                      <p className="font-medium text-sm">{alloc.project_name}</p>
                      <p className="text-xs text-slate-500">
                        {new Date(alloc.start_date).toLocaleDateString()} — {new Date(alloc.end_date).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="text-lg font-bold">{alloc.percent}%</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* New Allocations */}
          {employee && (
            <Card>
              <div className="flex items-center justify-between">
                <CardTitle>Add Allocation</CardTitle>
                <Button variant="outline" size="sm" onClick={addAllocation}>
                  <Plus size={14} /> Add Row
                </Button>
              </div>
              <CardContent className="mt-4 space-y-4">
                {allocations.map((alloc, idx) => (
                  <div key={idx} className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                      <div className="sm:col-span-2">
                        <Label>Project</Label>
                        <Select
                          value={alloc.projectId}
                          onChange={(e) => updateAllocation(idx, "projectId", e.target.value)}
                        >
                          <option value="">Select project...</option>
                          {mockProjects.map((p) => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                          ))}
                        </Select>
                      </div>
                      <div>
                        <Label>Allocation %</Label>
                        <Input
                          type="number"
                          min={0}
                          max={100}
                          value={alloc.percent}
                          onChange={(e) => updateAllocation(idx, "percent", parseInt(e.target.value) || 0)}
                        />
                      </div>
                      <div className="flex items-end">
                        <Button variant="ghost" size="sm" onClick={() => removeAllocation(idx)}>
                          <Trash2 size={16} className="text-red-500" />
                        </Button>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div>
                        <Label>Start Date</Label>
                        <Input
                          type="date"
                          value={alloc.startDate}
                          onChange={(e) => updateAllocation(idx, "startDate", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label>End Date</Label>
                        <Input
                          type="date"
                          value={alloc.endDate}
                          onChange={(e) => updateAllocation(idx, "endDate", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {allocations.length === 0 && (
                  <div className="py-8 text-center">
                    <p className="text-sm text-slate-500">Click &quot;Add Row&quot; to create a new allocation entry.</p>
                  </div>
                )}

                {/* Reason */}
                {allocations.length > 0 && (
                  <div>
                    <Label>Reason for change (required)</Label>
                    <Textarea
                      placeholder="Explain why this allocation is being made..."
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Validation & Actions */}
          {employee && allocations.length > 0 && (
            <div className="flex items-center justify-between">
              {totalAllocation > 100 && (
                <div className="flex items-center gap-2 text-red-600">
                  <AlertTriangle size={16} />
                  <span className="text-sm font-medium">Over-allocation: {totalAllocation}% (max 100%)</span>
                </div>
              )}
              <div className="flex gap-2 ml-auto">
                <Button variant="outline">
                  <Save size={16} /> Save Draft
                </Button>
                <Button disabled={totalAllocation > 100 || !reason}>
                  <Send size={16} /> Submit for Acknowledgement
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          {employee ? (
            <>
              <Card>
                <div className="flex items-center gap-3">
                  <Avatar name={employee.name} size="md" />
                  <div>
                    <p className="font-medium">{employee.name}</p>
                    <p className="text-xs text-slate-500">{employee.title}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-xs text-slate-500 mb-1">Total Allocation</p>
                  <AllocationMeter percent={totalAllocation} size="lg" />
                </div>
              </Card>
              <Card>
                <CardTitle className="text-sm">Utilization Trend</CardTitle>
                <CardContent className="mt-3">
                  <div className="space-y-2">
                    {["Week 1", "Week 2", "Week 3", "Week 4"].map((week, i) => (
                      <div key={week} className="flex items-center gap-2">
                        <span className="w-16 text-xs text-slate-500">{week}</span>
                        <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-700">
                          <div
                            className="h-2 rounded-full bg-blue-500"
                            style={{ width: `${[65, 70, 55, employee.utilization_percent][i]}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium w-10 text-right">
                          {[65, 70, 55, employee.utilization_percent][i]}%
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <div className="py-8 text-center">
                <p className="text-sm text-slate-500">Select an employee to view their details and manage allocations.</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
