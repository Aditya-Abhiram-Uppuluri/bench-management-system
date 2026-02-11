"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";
import {
  LayoutDashboard, Users, UserCircle, FolderKanban, CalendarRange,
  BarChart3, Sparkles, BookOpen, Bell, ShieldAlert, FileBarChart,
  Settings, MessageSquare, ChevronLeft, ChevronRight,
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  roles?: ("admin" | "manager" | "employee")[];
  children?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
  { label: "Bench", href: "/bench", icon: <Users size={20} /> },
  { label: "Employees", href: "/employees", icon: <UserCircle size={20} /> },
  { label: "Projects", href: "/projects", icon: <FolderKanban size={20} /> },
  { label: "Allocation Planner", href: "/allocation", icon: <CalendarRange size={20} /> },
  { label: "Utilization", href: "/utilization", icon: <BarChart3 size={20} /> },
  { label: "Recommendations", href: "/recommendations", icon: <Sparkles size={20} /> },
  { label: "Skills Library", href: "/admin/skills", icon: <BookOpen size={20} />, roles: ["admin", "manager"] },
  { label: "Alerts & Rules", href: "/alerts", icon: <Bell size={20} /> },
  { label: "Reports", href: "/reports", icon: <FileBarChart size={20} /> },
  { label: "Messaging", href: "/messaging", icon: <MessageSquare size={20} />, roles: ["admin", "manager"] },
  { label: "Settings", href: "/admin/settings", icon: <Settings size={20} />, roles: ["admin"] },
];

export function Sidebar() {
  const pathname = usePathname();
  const { role } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const filteredItems = navItems.filter(
    (item) => !item.roles || item.roles.includes(role)
  );

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900 transition-all duration-200",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo / App Name */}
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-700">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
              B
            </div>
            <span className="text-lg font-bold text-slate-900 dark:text-white">BenchOS</span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {filteredItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <span className={cn(isActive && "text-blue-600 dark:text-blue-400")}>
                    {item.icon}
                  </span>
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Role Switcher (dev only) */}
      <div className="border-t border-slate-200 p-3 dark:border-slate-700">
        {!collapsed && (
          <div className="rounded-lg bg-slate-50 p-2 dark:bg-slate-800">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Dev: Switch Role
            </p>
            <RoleSwitcher />
          </div>
        )}
      </div>
    </aside>
  );
}

function RoleSwitcher() {
  const { role, setRole } = useAuth();
  return (
    <div className="flex gap-1">
      {(["admin", "manager", "employee"] as const).map((r) => (
        <button
          key={r}
          onClick={() => setRole(r)}
          className={cn(
            "rounded px-2 py-1 text-[11px] font-medium capitalize transition-colors",
            role === r
              ? "bg-blue-600 text-white"
              : "bg-white text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300"
          )}
        >
          {r}
        </button>
      ))}
    </div>
  );
}
