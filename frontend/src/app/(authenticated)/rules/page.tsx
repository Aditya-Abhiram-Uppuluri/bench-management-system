"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form";
import { mockAlertRules } from "@/lib/mock-data";
import { ArrowLeft, Plus, Save } from "lucide-react";

export default function RulesPage() {
  const [rules, setRules] = useState(mockAlertRules);

  const toggleRule = (id: string) => {
    setRules(rules.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)));
  };

  return (
    <div className="space-y-6">
      <Link href="/alerts" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700">
        <ArrowLeft size={16} /> Back to Alerts
      </Link>

      <PageHeader
        title="Alert Rules"
        description="Configure thresholds and conditions for automated alerts"
        actions={
          <Button size="sm">
            <Plus size={16} /> Add Rule
          </Button>
        }
      />

      <div className="space-y-4">
        {rules.map((rule) => (
          <Card key={rule.id}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100">{rule.name}</h3>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                    rule.enabled ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
                  }`}>
                    {rule.enabled ? "Active" : "Disabled"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500">{rule.description}</p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <Label>Type</Label>
                    <p className="text-sm font-medium capitalize">{rule.type.replace("_", " ")}</p>
                  </div>
                  <div>
                    <Label>Threshold</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={rule.threshold}
                        className="w-24"
                        onChange={() => {}}
                      />
                      <span className="text-sm text-slate-500">%</span>
                    </div>
                  </div>
                  {rule.duration_weeks && (
                    <div>
                      <Label>Duration</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          value={rule.duration_weeks}
                          className="w-24"
                          onChange={() => {}}
                        />
                        <span className="text-sm text-slate-500">weeks</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleRule(rule.id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    rule.enabled ? "bg-blue-600" : "bg-slate-300 dark:bg-slate-600"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      rule.enabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex justify-end">
        <Button>
          <Save size={16} /> Save Changes
        </Button>
      </div>
    </div>
  );
}
