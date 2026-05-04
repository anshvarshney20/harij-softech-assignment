"use client";

import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--bg-page)]">
      <Sidebar />
      <div
        className="flex min-h-screen flex-col pl-0 md:pl-[var(--sidebar-w)]"
        style={{ transition: "padding 0.2s ease" }}
      >
        <TopBar />
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
