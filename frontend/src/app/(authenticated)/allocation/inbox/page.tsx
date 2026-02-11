"use client";

import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { mockAllocationChanges } from "@/lib/mock-data";
import { ArrowLeft, Check, X, Eye } from "lucide-react";

export default function AllocationInboxPage() {
  const pendingChanges = mockAllocationChanges.filter((c) => !c.acknowledged);

  return (
    <div className="space-y-6">
      <Link href="/allocation" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700">
        <ArrowLeft size={16} /> Back to Allocation Planner
      </Link>

      <PageHeader
        title="Allocation Acknowledgement Inbox"
        description="Review and acknowledge pending allocation changes"
      />

      {pendingChanges.length === 0 ? (
        <Card>
          <CardContent>
            <div className="py-12 text-center">
              <p className="text-lg font-medium text-slate-700 dark:text-slate-300">All caught up!</p>
              <p className="mt-1 text-sm text-slate-500">No pending allocation changes to review.</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {pendingChanges.map((change) => (
            <Card key={change.id}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <Avatar name={change.employee_name} size="md" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100">{change.employee_name}</h3>
                    <p className="text-sm text-slate-500">{change.project_name}</p>
                    <div className="mt-1 flex items-center gap-2 text-sm">
                      <span className="text-slate-500">Allocation:</span>
                      <span className="font-medium text-red-500 line-through">{change.old_percent}%</span>
                      <span className="text-slate-400">→</span>
                      <span className="font-bold text-green-600">{change.new_percent}%</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      Changed by {change.changed_by} on {new Date(change.changed_at).toLocaleDateString()}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 italic">&ldquo;{change.reason}&rdquo;</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye size={14} /> View Details
                  </Button>
                  <Button variant="danger" size="sm">
                    <X size={14} /> Reject
                  </Button>
                  <Button size="sm">
                    <Check size={14} /> Accept
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Also show acknowledged changes */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-4">Recently Acknowledged</h2>
        {mockAllocationChanges
          .filter((c) => c.acknowledged)
          .map((change) => (
            <Card key={change.id} className="mb-3 opacity-70">
              <div className="flex items-center gap-4">
                <Avatar name={change.employee_name} size="sm" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{change.employee_name} — {change.project_name}</p>
                  <p className="text-xs text-slate-500">{change.old_percent}% → {change.new_percent}%</p>
                </div>
                <span className="text-xs font-medium text-green-600">Acknowledged</span>
              </div>
            </Card>
          ))}
      </div>
    </div>
  );
}
