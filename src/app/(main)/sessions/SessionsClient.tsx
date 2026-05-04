"use client";

import dynamic from "next/dynamic";

const SessionsView = dynamic(
  () => import("@/components/sessions/SessionsView").then((m) => m.SessionsView),
  {
    ssr: false,
    loading: () => (
      <div className="mx-auto max-w-[1400px] px-4 py-16 text-sm text-[var(--text-muted)]">
        Loading sessions…
      </div>
    ),
  }
);

export default function SessionsClient() {
  return <SessionsView />;
}
