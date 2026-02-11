// ============================================================
// Bench Management System — Core Type Definitions
// ============================================================

export type Role = "admin" | "manager" | "employee";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  tenantId: string;
  avatarUrl?: string;
}

export interface Tenant {
  id: string;
  name: string;
  logoUrl?: string;
}

// ---- Employee ----
export type EmployeeStatus = "bench" | "partial" | "fully_allocated" | "over_allocated";

export interface Employee {
  id: string;
  associate_id: string;
  name: string;
  email: string;
  title: string;
  location: string;
  department: string;
  allocation_percent: number;
  utilization_percent: number;
  status: EmployeeStatus;
  skills: EmployeeSkill[];
  avatar_url?: string;
  manager_id?: string;
  joined_date: string;
}

export interface EmployeeSkill {
  id: string;
  skill_id: string;
  skill_name: string;
  proficiency: number; // 1-5
  last_updated: string;
  endorsed: boolean;
  endorsed_by?: string;
}

// ---- Skills ----
export interface Skill {
  id: string;
  name: string;
  category: string;
  description?: string;
}

// ---- Projects ----
export type ProjectStatus = "active" | "completed" | "on_hold" | "planned";

export interface Project {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  start_date: string;
  end_date: string;
  team_size: number;
  utilization_avg: number;
  description?: string;
}

export interface Demand {
  id: string;
  project_id: string;
  role_name: string;
  requirements: string;
  start_date: string;
  end_date: string;
  headcount: number;
  priority: "low" | "medium" | "high" | "critical";
  status: "open" | "filled" | "partially_filled" | "cancelled";
}

// ---- Allocations ----
export interface Allocation {
  id: string;
  employee_id: string;
  project_id: string;
  project_name: string;
  percent: number;
  start_date: string;
  end_date: string;
  status: "active" | "pending" | "completed" | "draft";
  acknowledged: boolean;
  reason?: string;
  changed_by?: string;
  changed_at?: string;
}

export interface AllocationChange {
  id: string;
  allocation_id: string;
  employee_id: string;
  employee_name: string;
  project_name: string;
  old_percent: number;
  new_percent: number;
  changed_by: string;
  changed_at: string;
  reason: string;
  acknowledged: boolean;
}

// ---- Utilization ----
export interface UtilizationRecord {
  employee_id: string;
  employee_name: string;
  week_start: string;
  allocated_hours: number;
  actual_hours: number;
  utilization_percent: number;
  project_breakdown: { project_name: string; hours: number }[];
}

// ---- Recommendations ----
export interface RecommendationCandidate {
  employee_id: string;
  employee_name: string;
  title: string;
  location: string;
  fit_score: number;
  matched_skills: string[];
  skill_gaps: string[];
  current_allocation: number;
  availability: number;
  tiebreak_reason?: string;
}

// ---- Alerts ----
export type AlertType = "low_utilization" | "bench" | "over_allocation" | "demand_open" | "allocation_change";
export type AlertSeverity = "info" | "warning" | "critical";

export interface Alert {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  title: string;
  message: string;
  employee_id?: string;
  project_id?: string;
  created_at: string;
  resolved: boolean;
  resolved_by?: string;
}

export interface AlertRule {
  id: string;
  name: string;
  type: AlertType;
  threshold: number;
  duration_weeks?: number;
  enabled: boolean;
  description: string;
}

// ---- Messaging ----
export interface Campaign {
  id: string;
  name: string;
  target_group: "bench" | "project_team" | "skill_filter" | "custom";
  template: string;
  sent_at?: string;
  status: "draft" | "sent" | "sending";
  recipients_count: number;
}

// ---- Timesheets ----
export interface TimesheetEntry {
  id: string;
  employee_id: string;
  project_id: string;
  project_name: string;
  week_start: string;
  hours: number;
}

// ---- Reports ----
export interface AllocationMatrixRow {
  employee_id: string;
  employee_name: string;
  projects: { project_id: string; project_name: string; percent: number }[];
  total_allocation: number;
}
