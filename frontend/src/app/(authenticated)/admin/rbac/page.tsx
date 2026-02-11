"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/form";
import { DataTable } from "@/components/ui/data-table";
import { Plus, Edit2, Trash2, Shield, Save } from "lucide-react";

interface RoleConfig {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  scope: string;
  userCount: number;
}

const mockRoles: RoleConfig[] = [
  {
    id: "r1",
    name: "Admin",
    description: "Full system access and configuration",
    permissions: [
      "manage_users", "manage_settings", "manage_skills", "view_all_reports",
      "manage_allocations", "manage_demands", "send_messages", "view_all_employees",
    ],
    scope: "Organization",
    userCount: 2,
  },
  {
    id: "r2",
    name: "Manager",
    description: "Team and project management capabilities",
    permissions: [
      "view_team_employees", "manage_allocations", "manage_demands",
      "send_messages", "endorse_skills", "view_team_reports",
    ],
    scope: "Department/Team",
    userCount: 5,
  },
  {
    id: "r3",
    name: "Employee",
    description: "Self-service employee access",
    permissions: [
      "view_own_profile", "update_own_skills", "acknowledge_allocations",
      "view_own_timesheets",
    ],
    scope: "Self",
    userCount: 45,
  },
];

const allPermissions = [
  "manage_users", "manage_settings", "manage_skills", "view_all_reports",
  "manage_allocations", "manage_demands", "send_messages", "view_all_employees",
  "view_team_employees", "endorse_skills", "view_team_reports",
  "view_own_profile", "update_own_skills", "acknowledge_allocations", "view_own_timesheets",
];

export default function RBACPage() {
  const [roles, setRoles] = useState(mockRoles);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const activeRole = roles.find((r) => r.id === selectedRole);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Roles & Permissions"
        description="Configure RBAC — role-based access controls for your organization"
        actions={
          <Button size="sm">
            <Plus size={16} /> Add Role
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Roles List */}
        <div className="space-y-3">
          {roles.map((role) => (
            <Card
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={selectedRole === role.id ? "border-blue-500 ring-1 ring-blue-500" : "cursor-pointer"}
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-slate-100 p-2 dark:bg-slate-700">
                  <Shield size={20} className="text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <h3 className="font-semibold">{role.name}</h3>
                  <p className="text-xs text-slate-500">{role.description}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {role.permissions.length} permissions · {role.userCount} users · Scope: {role.scope}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Permission Editor */}
        <div className="lg:col-span-2">
          {activeRole ? (
            <Card>
              <div className="flex items-center justify-between">
                <CardTitle>
                  <span className="flex items-center gap-2">
                    <Shield size={20} /> {activeRole.name} — Permissions
                  </span>
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm"><Edit2 size={14} /> Edit Role</Button>
                  <Button variant="ghost" size="sm" className="text-red-600"><Trash2 size={14} /> Delete</Button>
                </div>
              </div>
              <CardContent className="mt-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mb-6">
                  <div>
                    <Label>Role Name</Label>
                    <Input defaultValue={activeRole.name} />
                  </div>
                  <div>
                    <Label>Scope</Label>
                    <Select defaultValue={activeRole.scope}>
                      <option value="Organization">Organization</option>
                      <option value="Department/Team">Department/Team</option>
                      <option value="Self">Self</option>
                    </Select>
                  </div>
                </div>

                <Label>Permissions</Label>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {allPermissions.map((perm) => (
                    <label
                      key={perm}
                      className="flex items-center gap-2 rounded-lg border border-slate-200 p-2 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                    >
                      <input
                        type="checkbox"
                        checked={activeRole.permissions.includes(perm)}
                        onChange={() => {}}
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm capitalize">{perm.replace(/_/g, " ")}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-6 flex justify-end">
                  <Button><Save size={16} /> Save Permissions</Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Shield size={48} className="text-slate-300" />
                <h3 className="mt-4 text-lg font-medium text-slate-700 dark:text-slate-300">Select a Role</h3>
                <p className="mt-1 text-sm text-slate-500">Click on a role to view and edit its permissions.</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
