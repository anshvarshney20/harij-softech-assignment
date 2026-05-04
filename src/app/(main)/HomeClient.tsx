"use client";

import dynamic from "next/dynamic";

const DashboardHome = dynamic(
  () =>
    import("@/components/dashboard/DashboardHome").then((m) => m.DashboardHome),
  {
    ssr: false,
    loading: () => (
      <div className="mx-auto max-w-[1400px] px-4 py-16 text-sm text-[var(--text-muted)]">
        Loading dashboard…
      </div>
    ),
  }
);

export default function HomeClient() {
  return <DashboardHome />;
}
