"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea, Label } from "@/components/ui/form";
import { Tabs } from "@/components/ui/tabs";
import { DataTable } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/badges";
import { Avatar } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/empty-state";
import { mockCampaigns as campaigns } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import {
  Send,
  Mail,
  Users,
  Eye,
  ChevronDown,
  ChevronUp,
  PlusCircle,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const templateVariables = ["{name}", "{current_projects}", "{days_on_bench}", "{manager_name}"];

const sentMessages = [
  {
    id: "m1",
    subject: "Upskilling Opportunity – Cloud Certification",
    recipients: "Bench employees (8)",
    sentAt: "2024-01-12T10:30:00Z",
    status: "delivered" as const,
    openRate: "62%",
  },
  {
    id: "m2",
    subject: "New Project Openings – Q1 2024",
    recipients: "All employees (52)",
    sentAt: "2024-01-10T14:00:00Z",
    status: "delivered" as const,
    openRate: "78%",
  },
  {
    id: "m3",
    subject: "Weekly Bench Status Update",
    recipients: "Managers (5)",
    sentAt: "2024-01-08T09:00:00Z",
    status: "delivered" as const,
    openRate: "100%",
  },
];

export default function MessagingPage() {
  const [activeTab, setActiveTab] = useState("compose");
  const [targetGroup, setTargetGroup] = useState("bench");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const previewBody = body
    .replace("{name}", "John Smith")
    .replace("{current_projects}", "Internal R&D")
    .replace("{days_on_bench}", "14")
    .replace("{manager_name}", "Sarah Johnson");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Messaging Center"
        description="Compose and send targeted messages to employees, teams, or groups"
      />

      <Tabs
        tabs={[
          { id: "compose", label: "Compose" },
          { id: "sent", label: "Sent Messages" },
          { id: "campaigns", label: "Campaigns" },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Compose Tab */}
      {activeTab === "compose" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Compose Form */}
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardTitle>
                <span className="flex items-center gap-2">
                  <Mail size={20} /> New Message
                </span>
              </CardTitle>
              <CardContent className="mt-4 space-y-4">
                {/* Target Group */}
                <div>
                  <Label>Target Group</Label>
                  <Select value={targetGroup} onChange={(e) => setTargetGroup(e.target.value)}>
                    <option value="bench">Bench Employees</option>
                    <option value="under-utilized">Under-utilized (&lt;50%)</option>
                    <option value="all">All Employees</option>
                    <option value="managers">Managers Only</option>
                    <option value="custom">Custom Selection…</option>
                  </Select>
                  <p className="mt-1 text-xs text-slate-500">
                    {targetGroup === "bench" && "8 employees on bench will receive this message"}
                    {targetGroup === "under-utilized" && "3 under-utilized employees will receive this message"}
                    {targetGroup === "all" && "52 employees will receive this message"}
                    {targetGroup === "managers" && "5 managers will receive this message"}
                    {targetGroup === "custom" && "Select specific employees below"}
                  </p>
                </div>

                {/* Subject */}
                <div>
                  <Label>Subject</Label>
                  <Input
                    placeholder="Enter message subject…"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>

                {/* Body */}
                <div>
                  <div className="flex items-center justify-between">
                    <Label>Message Body</Label>
                    <div className="flex flex-wrap gap-1">
                      {templateVariables.map((v) => (
                        <button
                          key={v}
                          onClick={() => setBody((prev) => prev + " " + v)}
                          className="rounded bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400"
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                  <Textarea
                    placeholder="Type your message here. Use template variables to personalize…"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    rows={8}
                  />
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-700">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPreview(!showPreview)}
                  >
                    <Eye size={16} /> {showPreview ? "Hide" : "Show"} Preview
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Clock size={16} /> Schedule
                    </Button>
                    <Button size="sm">
                      <Send size={16} /> Send Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Preview */}
            {showPreview && (
              <Card>
                <CardTitle>
                  <span className="flex items-center gap-2">
                    <Eye size={20} /> Message Preview
                  </span>
                </CardTitle>
                <CardContent className="mt-4">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                    <p className="text-xs text-slate-500">To: John Smith (john.smith@company.com)</p>
                    <p className="mt-1 font-semibold">{subject || "(No subject)"}</p>
                    <div className="mt-3 whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-300">
                      {previewBody || "(No message body)"}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar: Quick Templates */}
          <div className="space-y-4">
            <Card>
              <CardTitle>Quick Templates</CardTitle>
              <CardContent className="mt-3 space-y-2">
                {[
                  { label: "Upskilling Opportunity", subj: "Upskilling Opportunity", body: "Hi {name},\n\nWe have an upskilling opportunity that matches your skill profile. You've been on bench for {days_on_bench} days and this could be a great way to build new capabilities.\n\nPlease check with {manager_name} for details." },
                  { label: "New Project Opening", subj: "New Project Opening — Interested?", body: "Hi {name},\n\nA new project opening is available that matches your skillset. Your current projects include {current_projects}.\n\nLet us know if you'd like to be considered for this role." },
                  { label: "Bench Check-In", subj: "Weekly Bench Check-In", body: "Hi {name},\n\nThis is your weekly bench check-in. You've been on bench for {days_on_bench} days. Please update your skill profile and let {manager_name} know if you have any questions." },
                ].map((tpl, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSubject(tpl.subj);
                      setBody(tpl.body);
                    }}
                    className="w-full rounded-lg border border-slate-200 p-3 text-left hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                  >
                    <p className="text-sm font-medium">{tpl.label}</p>
                    <p className="mt-0.5 text-xs text-slate-500 line-clamp-2">{tpl.body.slice(0, 80)}…</p>
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardTitle>Template Variables</CardTitle>
              <CardContent className="mt-3">
                <div className="space-y-2 text-xs">
                  {[
                    { var: "{name}", desc: "Employee full name" },
                    { var: "{current_projects}", desc: "Comma-separated project list" },
                    { var: "{days_on_bench}", desc: "Days on bench" },
                    { var: "{manager_name}", desc: "Reporting manager's name" },
                  ].map((v) => (
                    <div key={v.var} className="flex justify-between">
                      <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-blue-700 dark:bg-slate-700 dark:text-blue-400">
                        {v.var}
                      </code>
                      <span className="text-slate-500">{v.desc}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Sent Messages Tab */}
      {activeTab === "sent" && (
        <Card>
          <DataTable
            columns={[
              {
                key: "subject",
                header: "Subject",
                render: (row) => <span className="font-medium">{row.subject}</span>,
              },
              { key: "recipients", header: "Recipients" },
              {
                key: "sentAt",
                header: "Sent",
                render: (row) => formatDate(row.sentAt),
              },
              {
                key: "status",
                header: "Status",
                render: (row) => (
                  <span className="inline-flex items-center gap-1 text-sm text-green-600">
                    <CheckCircle2 size={14} /> {row.status}
                  </span>
                ),
              },
              { key: "openRate", header: "Open Rate" },
            ]}
            data={sentMessages}
            keyField="id"
            emptyMessage="No messages sent yet"
          />
        </Card>
      )}

      {/* Campaigns Tab */}
      {activeTab === "campaigns" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button size="sm">
              <PlusCircle size={16} /> New Campaign
            </Button>
          </div>
          {campaigns.length === 0 ? (
            <EmptyState
              icon={<Mail size={48} />}
              title="No Campaigns Yet"
              description="Create a campaign to send targeted messages to groups of employees."
              action={<Button size="sm"><PlusCircle size={16} /> Create Campaign</Button>}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {campaigns.map((campaign) => (
                <Card key={campaign.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{campaign.name}</h3>
                    <p className="mt-1 text-xs text-slate-500">
                        Target: <span className="capitalize">{campaign.target_group.replace(/_/g, " ")}</span>
                      </p>
                    </div>
                    <StatusBadge status={campaign.status === "sent" ? "fully_allocated" : campaign.status === "draft" ? "bench" : "partial"} />
                  </div>
                  <CardContent className="mt-3 space-y-2">
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                      {campaign.template}
                    </p>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{campaign.recipients_count} recipients</span>
                      {campaign.sent_at && <span>Sent {formatDate(campaign.sent_at)}</span>}
                    </div>
                    <div className="flex gap-2 pt-2">
                      {campaign.status === "draft" && (
                        <>
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button size="sm"><Send size={14} /> Send</Button>
                        </>
                      )}
                      {campaign.status === "sent" && (
                        <Button variant="ghost" size="sm">View Report</Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
