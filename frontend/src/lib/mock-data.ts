// ============================================================
// Mock Data for Bench Management System
// ============================================================
import {
  Employee, Project, Demand, Allocation, AllocationChange,
  UtilizationRecord, Alert, AlertRule, Skill, Campaign,
  TimesheetEntry, RecommendationCandidate, AllocationMatrixRow,
} from "./types";

// ---- Employees ----
export const mockEmployees: Employee[] = [
  {
    id: "e1", associate_id: "A1001", name: "Alice Johnson", email: "alice@company.com",
    title: "Senior Frontend Developer", location: "New York", department: "Engineering",
    allocation_percent: 0, utilization_percent: 12, status: "bench",
    skills: [
      { id: "es1", skill_id: "s1", skill_name: "React", proficiency: 5, last_updated: "2026-01-15", endorsed: true, endorsed_by: "Bob" },
      { id: "es2", skill_id: "s2", skill_name: "TypeScript", proficiency: 4, last_updated: "2026-01-15", endorsed: true },
      { id: "es3", skill_id: "s5", skill_name: "Next.js", proficiency: 4, last_updated: "2026-01-10", endorsed: false },
    ],
    joined_date: "2023-06-15",
  },
  {
    id: "e2", associate_id: "A1002", name: "Bob Smith", email: "bob@company.com",
    title: "Backend Engineer", location: "San Francisco", department: "Engineering",
    allocation_percent: 50, utilization_percent: 48, status: "partial",
    skills: [
      { id: "es4", skill_id: "s3", skill_name: "Python", proficiency: 5, last_updated: "2026-01-10", endorsed: true },
      { id: "es5", skill_id: "s4", skill_name: "Django", proficiency: 4, last_updated: "2026-01-10", endorsed: true },
      { id: "es6", skill_id: "s9", skill_name: "PostgreSQL", proficiency: 4, last_updated: "2025-12-01", endorsed: false },
    ],
    joined_date: "2022-03-01",
  },
  {
    id: "e3", associate_id: "A1003", name: "Carol Williams", email: "carol@company.com",
    title: "Full Stack Developer", location: "Austin", department: "Engineering",
    allocation_percent: 100, utilization_percent: 95, status: "fully_allocated",
    skills: [
      { id: "es7", skill_id: "s1", skill_name: "React", proficiency: 4, last_updated: "2026-01-05", endorsed: true },
      { id: "es8", skill_id: "s3", skill_name: "Python", proficiency: 3, last_updated: "2025-12-20", endorsed: false },
      { id: "es9", skill_id: "s6", skill_name: "Node.js", proficiency: 4, last_updated: "2026-01-01", endorsed: true },
    ],
    joined_date: "2021-09-10",
  },
  {
    id: "e4", associate_id: "A1004", name: "David Lee", email: "david@company.com",
    title: "DevOps Engineer", location: "Seattle", department: "Infrastructure",
    allocation_percent: 120, utilization_percent: 110, status: "over_allocated",
    skills: [
      { id: "es10", skill_id: "s7", skill_name: "AWS", proficiency: 5, last_updated: "2026-01-20", endorsed: true },
      { id: "es11", skill_id: "s8", skill_name: "Kubernetes", proficiency: 4, last_updated: "2026-01-18", endorsed: true },
      { id: "es12", skill_id: "s10", skill_name: "Terraform", proficiency: 4, last_updated: "2025-11-15", endorsed: false },
    ],
    joined_date: "2022-07-20",
  },
  {
    id: "e5", associate_id: "A1005", name: "Eva Martinez", email: "eva@company.com",
    title: "Data Scientist", location: "New York", department: "Data",
    allocation_percent: 30, utilization_percent: 25, status: "partial",
    skills: [
      { id: "es13", skill_id: "s3", skill_name: "Python", proficiency: 5, last_updated: "2026-02-01", endorsed: true },
      { id: "es14", skill_id: "s11", skill_name: "Machine Learning", proficiency: 4, last_updated: "2026-01-28", endorsed: true },
      { id: "es15", skill_id: "s12", skill_name: "TensorFlow", proficiency: 3, last_updated: "2025-12-10", endorsed: false },
    ],
    joined_date: "2023-01-15",
  },
  {
    id: "e6", associate_id: "A1006", name: "Frank Chen", email: "frank@company.com",
    title: "QA Engineer", location: "Austin", department: "Quality",
    allocation_percent: 0, utilization_percent: 5, status: "bench",
    skills: [
      { id: "es16", skill_id: "s13", skill_name: "Selenium", proficiency: 4, last_updated: "2026-01-10", endorsed: true },
      { id: "es17", skill_id: "s14", skill_name: "Cypress", proficiency: 3, last_updated: "2025-12-15", endorsed: false },
      { id: "es18", skill_id: "s3", skill_name: "Python", proficiency: 3, last_updated: "2025-11-20", endorsed: false },
    ],
    joined_date: "2024-02-01",
  },
  {
    id: "e7", associate_id: "A1007", name: "Grace Kim", email: "grace@company.com",
    title: "UX Designer", location: "San Francisco", department: "Design",
    allocation_percent: 80, utilization_percent: 78, status: "fully_allocated",
    skills: [
      { id: "es19", skill_id: "s15", skill_name: "Figma", proficiency: 5, last_updated: "2026-02-05", endorsed: true },
      { id: "es20", skill_id: "s16", skill_name: "User Research", proficiency: 4, last_updated: "2026-01-15", endorsed: true },
      { id: "es21", skill_id: "s1", skill_name: "React", proficiency: 2, last_updated: "2025-10-01", endorsed: false },
    ],
    joined_date: "2023-04-20",
  },
  {
    id: "e8", associate_id: "A1008", name: "Henry Patel", email: "henry@company.com",
    title: "Senior Backend Developer", location: "Seattle", department: "Engineering",
    allocation_percent: 100, utilization_percent: 92, status: "fully_allocated",
    skills: [
      { id: "es22", skill_id: "s17", skill_name: "Java", proficiency: 5, last_updated: "2026-01-25", endorsed: true },
      { id: "es23", skill_id: "s18", skill_name: "Spring Boot", proficiency: 5, last_updated: "2026-01-25", endorsed: true },
      { id: "es24", skill_id: "s9", skill_name: "PostgreSQL", proficiency: 4, last_updated: "2025-12-20", endorsed: true },
    ],
    joined_date: "2020-11-01",
  },
];

// ---- Skills Library ----
export const mockSkills: Skill[] = [
  { id: "s1", name: "React", category: "Frontend" },
  { id: "s2", name: "TypeScript", category: "Languages" },
  { id: "s3", name: "Python", category: "Languages" },
  { id: "s4", name: "Django", category: "Backend" },
  { id: "s5", name: "Next.js", category: "Frontend" },
  { id: "s6", name: "Node.js", category: "Backend" },
  { id: "s7", name: "AWS", category: "Cloud" },
  { id: "s8", name: "Kubernetes", category: "DevOps" },
  { id: "s9", name: "PostgreSQL", category: "Database" },
  { id: "s10", name: "Terraform", category: "DevOps" },
  { id: "s11", name: "Machine Learning", category: "Data Science" },
  { id: "s12", name: "TensorFlow", category: "Data Science" },
  { id: "s13", name: "Selenium", category: "Testing" },
  { id: "s14", name: "Cypress", category: "Testing" },
  { id: "s15", name: "Figma", category: "Design" },
  { id: "s16", name: "User Research", category: "Design" },
  { id: "s17", name: "Java", category: "Languages" },
  { id: "s18", name: "Spring Boot", category: "Backend" },
  { id: "s19", name: "Docker", category: "DevOps" },
  { id: "s20", name: "GraphQL", category: "Backend" },
];

// ---- Projects ----
export const mockProjects: Project[] = [
  {
    id: "p1", name: "Phoenix Platform", client: "Acme Corp", status: "active",
    start_date: "2025-09-01", end_date: "2026-06-30", team_size: 8, utilization_avg: 88,
    description: "Enterprise platform rebuild with modern tech stack",
  },
  {
    id: "p2", name: "DataVault Migration", client: "TechGiant Inc", status: "active",
    start_date: "2025-11-01", end_date: "2026-03-31", team_size: 5, utilization_avg: 72,
    description: "Cloud migration of legacy data warehouse",
  },
  {
    id: "p3", name: "Mobile Banking App", client: "FinServ Bank", status: "planned",
    start_date: "2026-03-01", end_date: "2026-12-31", team_size: 0, utilization_avg: 0,
    description: "New mobile banking application for retail customers",
  },
  {
    id: "p4", name: "AI Analytics Dashboard", client: "RetailMax", status: "active",
    start_date: "2026-01-01", end_date: "2026-07-31", team_size: 4, utilization_avg: 65,
    description: "AI-powered analytics dashboard for retail insights",
  },
  {
    id: "p5", name: "Legacy ERP Upgrade", client: "ManuCo", status: "on_hold",
    start_date: "2025-06-01", end_date: "2026-04-30", team_size: 6, utilization_avg: 45,
    description: "Upgrading legacy ERP system to cloud-native architecture",
  },
];

// ---- Demands ----
export const mockDemands: Demand[] = [
  { id: "d1", project_id: "p1", role_name: "Senior React Developer", requirements: "5+ years React, TypeScript, Next.js experience", start_date: "2026-02-15", end_date: "2026-06-30", headcount: 2, priority: "high", status: "open" },
  { id: "d2", project_id: "p2", role_name: "Cloud Architect", requirements: "AWS/Azure, Kubernetes, Terraform experience", start_date: "2026-02-01", end_date: "2026-03-31", headcount: 1, priority: "critical", status: "open" },
  { id: "d3", project_id: "p3", role_name: "Mobile Developer", requirements: "React Native or Flutter, 3+ years mobile dev", start_date: "2026-03-01", end_date: "2026-12-31", headcount: 3, priority: "medium", status: "open" },
  { id: "d4", project_id: "p4", role_name: "Data Scientist", requirements: "Python, ML, TensorFlow/PyTorch experience", start_date: "2026-02-01", end_date: "2026-07-31", headcount: 1, priority: "high", status: "partially_filled" },
  { id: "d5", project_id: "p1", role_name: "QA Engineer", requirements: "Automated testing, Selenium/Cypress", start_date: "2026-03-01", end_date: "2026-06-30", headcount: 1, priority: "low", status: "open" },
];

// ---- Allocations ----
export const mockAllocations: Allocation[] = [
  { id: "a1", employee_id: "e2", project_id: "p1", project_name: "Phoenix Platform", percent: 50, start_date: "2025-11-01", end_date: "2026-03-31", status: "active", acknowledged: true },
  { id: "a2", employee_id: "e3", project_id: "p1", project_name: "Phoenix Platform", percent: 60, start_date: "2025-09-01", end_date: "2026-06-30", status: "active", acknowledged: true },
  { id: "a3", employee_id: "e3", project_id: "p2", project_name: "DataVault Migration", percent: 40, start_date: "2025-11-01", end_date: "2026-03-31", status: "active", acknowledged: true },
  { id: "a4", employee_id: "e4", project_id: "p1", project_name: "Phoenix Platform", percent: 60, start_date: "2025-10-01", end_date: "2026-06-30", status: "active", acknowledged: true },
  { id: "a5", employee_id: "e4", project_id: "p2", project_name: "DataVault Migration", percent: 60, start_date: "2025-11-01", end_date: "2026-03-31", status: "active", acknowledged: false },
  { id: "a6", employee_id: "e5", project_id: "p4", project_name: "AI Analytics Dashboard", percent: 30, start_date: "2026-01-01", end_date: "2026-07-31", status: "active", acknowledged: true },
  { id: "a7", employee_id: "e7", project_id: "p1", project_name: "Phoenix Platform", percent: 80, start_date: "2025-09-01", end_date: "2026-06-30", status: "active", acknowledged: true },
  { id: "a8", employee_id: "e8", project_id: "p2", project_name: "DataVault Migration", percent: 50, start_date: "2025-11-01", end_date: "2026-03-31", status: "active", acknowledged: true },
  { id: "a9", employee_id: "e8", project_id: "p4", project_name: "AI Analytics Dashboard", percent: 50, start_date: "2026-01-01", end_date: "2026-07-31", status: "active", acknowledged: true },
];

// ---- Allocation Changes ----
export const mockAllocationChanges: AllocationChange[] = [
  { id: "ac1", allocation_id: "a5", employee_id: "e4", employee_name: "David Lee", project_name: "DataVault Migration", old_percent: 40, new_percent: 60, changed_by: "Admin", changed_at: "2026-02-08T10:30:00Z", reason: "Increased scope of work", acknowledged: false },
  { id: "ac2", allocation_id: "a2", employee_id: "e3", employee_name: "Carol Williams", project_name: "Phoenix Platform", old_percent: 50, new_percent: 60, changed_by: "PM Jones", changed_at: "2026-02-07T14:00:00Z", reason: "Sprint planning adjustment", acknowledged: true },
  { id: "ac3", allocation_id: "a6", employee_id: "e5", employee_name: "Eva Martinez", project_name: "AI Analytics Dashboard", old_percent: 0, new_percent: 30, changed_by: "Admin", changed_at: "2026-02-05T09:00:00Z", reason: "New project onboarding", acknowledged: true },
];

// ---- Utilization Records ----
export const mockUtilization: UtilizationRecord[] = [
  { employee_id: "e1", employee_name: "Alice Johnson", week_start: "2026-02-03", allocated_hours: 0, actual_hours: 5, utilization_percent: 12, project_breakdown: [] },
  { employee_id: "e2", employee_name: "Bob Smith", week_start: "2026-02-03", allocated_hours: 20, actual_hours: 19, utilization_percent: 48, project_breakdown: [{ project_name: "Phoenix Platform", hours: 19 }] },
  { employee_id: "e3", employee_name: "Carol Williams", week_start: "2026-02-03", allocated_hours: 40, actual_hours: 38, utilization_percent: 95, project_breakdown: [{ project_name: "Phoenix Platform", hours: 24 }, { project_name: "DataVault Migration", hours: 14 }] },
  { employee_id: "e4", employee_name: "David Lee", week_start: "2026-02-03", allocated_hours: 48, actual_hours: 44, utilization_percent: 110, project_breakdown: [{ project_name: "Phoenix Platform", hours: 24 }, { project_name: "DataVault Migration", hours: 20 }] },
  { employee_id: "e5", employee_name: "Eva Martinez", week_start: "2026-02-03", allocated_hours: 12, actual_hours: 10, utilization_percent: 25, project_breakdown: [{ project_name: "AI Analytics Dashboard", hours: 10 }] },
  { employee_id: "e6", employee_name: "Frank Chen", week_start: "2026-02-03", allocated_hours: 0, actual_hours: 2, utilization_percent: 5, project_breakdown: [] },
  { employee_id: "e7", employee_name: "Grace Kim", week_start: "2026-02-03", allocated_hours: 32, actual_hours: 31, utilization_percent: 78, project_breakdown: [{ project_name: "Phoenix Platform", hours: 31 }] },
  { employee_id: "e8", employee_name: "Henry Patel", week_start: "2026-02-03", allocated_hours: 40, actual_hours: 37, utilization_percent: 92, project_breakdown: [{ project_name: "DataVault Migration", hours: 20 }, { project_name: "AI Analytics Dashboard", hours: 17 }] },
  // Previous weeks
  { employee_id: "e1", employee_name: "Alice Johnson", week_start: "2026-01-27", allocated_hours: 0, actual_hours: 3, utilization_percent: 8, project_breakdown: [] },
  { employee_id: "e2", employee_name: "Bob Smith", week_start: "2026-01-27", allocated_hours: 20, actual_hours: 18, utilization_percent: 45, project_breakdown: [{ project_name: "Phoenix Platform", hours: 18 }] },
  { employee_id: "e3", employee_name: "Carol Williams", week_start: "2026-01-27", allocated_hours: 40, actual_hours: 39, utilization_percent: 98, project_breakdown: [{ project_name: "Phoenix Platform", hours: 25 }, { project_name: "DataVault Migration", hours: 14 }] },
  { employee_id: "e4", employee_name: "David Lee", week_start: "2026-01-27", allocated_hours: 48, actual_hours: 46, utilization_percent: 115, project_breakdown: [{ project_name: "Phoenix Platform", hours: 25 }, { project_name: "DataVault Migration", hours: 21 }] },
];

// ---- Alerts ----
export const mockAlerts: Alert[] = [
  { id: "al1", type: "bench", severity: "warning", title: "Employee on bench", message: "Alice Johnson has been on bench for 3 weeks", employee_id: "e1", created_at: "2026-02-08T08:00:00Z", resolved: false },
  { id: "al2", type: "over_allocation", severity: "critical", title: "Over-allocation detected", message: "David Lee is allocated at 120%, exceeding capacity", employee_id: "e4", created_at: "2026-02-07T10:00:00Z", resolved: false },
  { id: "al3", type: "low_utilization", severity: "warning", title: "Low utilization alert", message: "Frank Chen utilization at 5% for 2 consecutive weeks", employee_id: "e6", created_at: "2026-02-06T09:00:00Z", resolved: false },
  { id: "al4", type: "demand_open", severity: "info", title: "Open demand", message: "Critical demand for Cloud Architect on DataVault Migration", project_id: "p2", created_at: "2026-02-05T11:00:00Z", resolved: false },
  { id: "al5", type: "allocation_change", severity: "info", title: "Allocation change pending", message: "David Lee has a pending allocation acknowledgement", employee_id: "e4", created_at: "2026-02-08T10:30:00Z", resolved: false },
  { id: "al6", type: "bench", severity: "warning", title: "Employee on bench", message: "Frank Chen has been on bench for 4 weeks", employee_id: "e6", created_at: "2026-02-03T08:00:00Z", resolved: false },
];

// ---- Alert Rules ----
export const mockAlertRules: AlertRule[] = [
  { id: "ar1", name: "Low Utilization Alert", type: "low_utilization", threshold: 50, duration_weeks: 2, enabled: true, description: "Alert when utilization drops below 50% for 2+ weeks" },
  { id: "ar2", name: "Bench Alert", type: "bench", threshold: 10, duration_weeks: 1, enabled: true, description: "Alert when allocation is below 10%" },
  { id: "ar3", name: "Over-allocation Alert", type: "over_allocation", threshold: 100, enabled: true, description: "Alert when allocation exceeds 100%" },
];

// ---- Recommendations ----
export const mockRecommendations: RecommendationCandidate[] = [
  { employee_id: "e1", employee_name: "Alice Johnson", title: "Senior Frontend Developer", location: "New York", fit_score: 92, matched_skills: ["React", "TypeScript", "Next.js"], skill_gaps: [], current_allocation: 0, availability: 100, tiebreak_reason: "Highest proficiency in React (5/5) and fully available" },
  { employee_id: "e6", employee_name: "Frank Chen", title: "QA Engineer", location: "Austin", fit_score: 65, matched_skills: ["Selenium", "Python"], skill_gaps: ["Cypress advanced"], current_allocation: 0, availability: 100, tiebreak_reason: "Available but skill match is partial" },
  { employee_id: "e5", employee_name: "Eva Martinez", title: "Data Scientist", location: "New York", fit_score: 45, matched_skills: ["Python"], skill_gaps: ["React", "TypeScript"], current_allocation: 30, availability: 70, tiebreak_reason: "Partial availability, skill overlap limited" },
];

// ---- Campaigns ----
export const mockCampaigns: Campaign[] = [
  { id: "c1", name: "Bench Engagement — Feb 2026", target_group: "bench", template: "Hi {name}, we have new opportunities matching your skills in {top_skills}. Current allocation: {allocation_percent}%.", sent_at: "2026-02-05T10:00:00Z", status: "sent", recipients_count: 2 },
  { id: "c2", name: "Phoenix Team Update", target_group: "project_team", template: "Hi {name}, a project update for Phoenix Platform...", status: "draft", recipients_count: 5 },
];

// ---- Timesheets ----
export const mockTimesheets: TimesheetEntry[] = [
  { id: "t1", employee_id: "e3", project_id: "p1", project_name: "Phoenix Platform", week_start: "2026-02-03", hours: 24 },
  { id: "t2", employee_id: "e3", project_id: "p2", project_name: "DataVault Migration", week_start: "2026-02-03", hours: 14 },
  { id: "t3", employee_id: "e4", project_id: "p1", project_name: "Phoenix Platform", week_start: "2026-02-03", hours: 24 },
  { id: "t4", employee_id: "e4", project_id: "p2", project_name: "DataVault Migration", week_start: "2026-02-03", hours: 20 },
  { id: "t5", employee_id: "e8", project_id: "p2", project_name: "DataVault Migration", week_start: "2026-02-03", hours: 20 },
  { id: "t6", employee_id: "e8", project_id: "p4", project_name: "AI Analytics Dashboard", week_start: "2026-02-03", hours: 17 },
];

// ---- Allocation Matrix ----
export const mockAllocationMatrix: AllocationMatrixRow[] = [
  { employee_id: "e1", employee_name: "Alice Johnson", projects: [], total_allocation: 0 },
  { employee_id: "e2", employee_name: "Bob Smith", projects: [{ project_id: "p1", project_name: "Phoenix Platform", percent: 50 }], total_allocation: 50 },
  { employee_id: "e3", employee_name: "Carol Williams", projects: [{ project_id: "p1", project_name: "Phoenix Platform", percent: 60 }, { project_id: "p2", project_name: "DataVault Migration", percent: 40 }], total_allocation: 100 },
  { employee_id: "e4", employee_name: "David Lee", projects: [{ project_id: "p1", project_name: "Phoenix Platform", percent: 60 }, { project_id: "p2", project_name: "DataVault Migration", percent: 60 }], total_allocation: 120 },
  { employee_id: "e5", employee_name: "Eva Martinez", projects: [{ project_id: "p4", project_name: "AI Analytics Dashboard", percent: 30 }], total_allocation: 30 },
  { employee_id: "e6", employee_name: "Frank Chen", projects: [], total_allocation: 0 },
  { employee_id: "e7", employee_name: "Grace Kim", projects: [{ project_id: "p1", project_name: "Phoenix Platform", percent: 80 }], total_allocation: 80 },
  { employee_id: "e8", employee_name: "Henry Patel", projects: [{ project_id: "p2", project_name: "DataVault Migration", percent: 50 }, { project_id: "p4", project_name: "AI Analytics Dashboard", percent: 50 }], total_allocation: 100 },
];
