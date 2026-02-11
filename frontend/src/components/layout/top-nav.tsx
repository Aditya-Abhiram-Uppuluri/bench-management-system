"use client";

import { useAuth } from "@/context/auth-context";
import { Bell, Search, LogOut, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { mockAlerts } from "@/lib/mock-data";

export function TopNav() {
  const { user, role, logout } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadAlerts = mockAlerts.filter((a) => !a.resolved).length;

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 dark:border-slate-700 dark:bg-slate-900">
      {/* Left side — search */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-400 hover:border-slate-300 dark:border-slate-700"
          >
            <Search size={16} />
            <span className="hidden sm:inline">Search employees, projects...</span>
            <kbd className="hidden rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-400 sm:inline dark:bg-slate-700">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Tenant selector (admin) */}
        {role === "admin" && (
          <button className="hidden items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 sm:flex dark:border-slate-700 dark:text-slate-400">
            Acme Corp
            <ChevronDown size={14} />
          </button>
        )}

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
            className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Bell size={20} />
            {unreadAlerts > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {unreadAlerts}
              </span>
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 rounded-xl border border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-800 z-50">
              <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">Notifications</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {mockAlerts.slice(0, 5).map((alert) => (
                  <div key={alert.id} className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-700/50">
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{alert.title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{alert.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="relative">
          <button
            onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
            className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Avatar name={user?.name || "User"} size="sm" />
            <div className="hidden text-left sm:block">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{user?.name}</p>
              <p className="text-[11px] capitalize text-slate-400">{role}</p>
            </div>
            <ChevronDown size={14} className="text-slate-400" />
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-slate-200 bg-white py-2 shadow-lg dark:border-slate-700 dark:bg-slate-800 z-50">
              <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{user?.name}</p>
                <p className="text-xs text-slate-500">{user?.email}</p>
                <p className="mt-1 text-[11px] capitalize text-blue-600 dark:text-blue-400">{role}</p>
              </div>
              {role === "admin" && (
                <a href="/admin/settings" className="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-700">
                  Settings
                </a>
              )}
              {role === "admin" && (
                <a href="/admin/rbac" className="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-700">
                  Roles & Permissions
                </a>
              )}
              <button
                onClick={logout}
                className={cn(
                  "flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                )}
              >
                <LogOut size={14} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
