"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { Role, User } from "@/lib/types";

interface AuthContextType {
  user: User | null;
  role: Role;
  setRole: (role: Role) => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  hasPermission: (requiredRoles: Role[]) => boolean;
}

const defaultUser: User = {
  id: "u1",
  name: "Admin User",
  email: "admin@company.com",
  role: "admin",
  tenantId: "t1",
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(defaultUser);
  const [role, setRoleState] = useState<Role>("admin");

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    if (user) {
      setUser({ ...user, role: newRole });
    }
  };

  const login = (_email: string, _password: string) => {
    // Mock login — will be replaced with real auth
    setUser(defaultUser);
  };

  const logout = () => {
    setUser(null);
  };

  const hasPermission = (requiredRoles: Role[]) => {
    return requiredRoles.includes(role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        setRole,
        isAuthenticated: !!user,
        login,
        logout,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
