"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import type { NavMenuItem } from "@/lib/rbac";
import type { RoleName } from "@/features/auth/types/auth.types";

interface DashboardShellProps {
  menus: NavMenuItem[];
  user: {
    name: string;
    username: string;
    role: RoleName;
  };
  children: ReactNode;
}

export function DashboardShell({ menus, user, children }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F7F6] text-[#13201C]">
      <Sidebar
        menus={menus}
        role={user.role}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="lg:pl-64 flex flex-col min-h-screen">
        <Navbar user={user} onOpenSidebar={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
