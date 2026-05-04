"use client";

import { Bell, MessageSquare, Search } from "lucide-react";

export function TopBar() {
  return (
    <header
      className="sticky top-0 z-30 flex h-[var(--header-h)] shrink-0 items-center gap-4 border-b border-[var(--border)] bg-[var(--surface)]/95 px-4 backdrop-blur-md sm:px-6"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="relative mx-auto flex w-full max-w-none flex-1 items-center gap-3">
        <div className="relative hidden min-w-0 flex-1 md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            placeholder="Search internships, certifications, consultants..."
            className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-page)] py-2 pl-10 pr-4 text-sm text-[var(--text)] outline-none ring-[var(--teal-ring)] placeholder:text-[var(--text-muted)] focus:border-[var(--teal)] focus:ring-2"
          />
        </div>
        <div className="flex flex-1 items-center justify-end gap-2 md:flex-none">
          <button
            type="button"
            className="relative rounded-xl p-2.5 text-[var(--text-muted)] hover:bg-[var(--bg-page)] hover:text-[var(--text)]"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#F04438]" />
          </button>
          <button
            type="button"
            className="rounded-xl p-2.5 text-[var(--text-muted)] hover:bg-[var(--bg-page)] hover:text-[var(--text)]"
            aria-label="Messages"
          >
            <MessageSquare className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="hidden h-11 shrink-0 rounded-xl bg-[#101828] px-4 text-sm font-semibold text-white hover:bg-[#1d2939] sm:inline-flex sm:items-center"
          >
            Upgrade Plan
          </button>
        </div>
      </div>
    </header>
  );
}
