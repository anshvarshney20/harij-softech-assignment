"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Brain,
  LayoutDashboard,
  LogOut,
  Map,
  MessageCircle,
  Settings,
  Sparkles,
  Store,
  Wallet,
  CreditCard,
} from "lucide-react";
import { LogoMark } from "./LogoMark";

function ProfileCard() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <div className="mt-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-page)] p-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[var(--teal)] to-[#6366f1] text-sm font-semibold text-white">
          AM
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[var(--text)]">Alex Miller</p>
          {isHome ? (
            <button type="button" className="text-xs font-semibold text-[#F79009] hover:underline">
              EDIT
            </button>
          ) : (
            <p className="text-xs font-medium text-[#F79009]">ELITE</p>
          )}
        </div>
        <button
          type="button"
          className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface)]"
          aria-label="Menu"
        >
          <span className="block h-1 w-1 rounded-full bg-current" />
        </button>
      </div>
    </div>
  );
}

const primary = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/sessions", label: "Career Roadmap", icon: Map },
  { href: "#", label: "Session", icon: MessageCircle },
  { href: "#", label: "Mental Wellness", icon: Brain },
  { href: "#", label: "Consultant Marketplace", icon: Store },
  { href: "/#consult-open-ai", label: "ConsultOpen AI", icon: Sparkles },
];

const secondary = [
  { href: "#", label: "Subscription", icon: CreditCard },
  { href: "#", label: "Wallet & Payments", icon: Wallet },
  { href: "#", label: "Settings", icon: Settings },
  { href: "#", label: "Logout", icon: LogOut },
];

function NavButton({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active: boolean;
}) {
  const cls = [
    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
    active
      ? "bg-[var(--teal)] text-white shadow-sm"
      : "text-[var(--text-muted)] hover:bg-[var(--bg-page)] hover:text-[var(--text)]",
  ].join(" ");

  if (href === "#") {
    return (
      <button type="button" className={`w-full text-left ${cls}`}>
        <Icon className="h-5 w-5 shrink-0 opacity-90" />
        {label}
      </button>
    );
  }

  return (
    <Link href={href} className={cls}>
      <Icon className="h-5 w-5 shrink-0 opacity-90" />
      {label}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="fixed left-0 top-0 z-40 flex h-screen w-[var(--sidebar-w)] flex-col border-r border-[var(--border)] bg-[var(--surface)] px-3 py-5"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="flex items-center gap-2 px-2 pb-6">
        <LogoMark />
        <span className="text-lg font-semibold tracking-tight text-[var(--text)]">ConsultOpen</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
        <div className="flex flex-col gap-0.5">
          {primary.map((item) => {
            const active =
              item.href === "/sessions"
                ? pathname === "/sessions"
                : item.href === "/" && item.label === "Dashboard"
                  ? pathname === "/"
                  : false;
            return (
              <NavButton
                key={item.label}
                href={item.href}
                label={item.label}
                icon={item.icon}
                active={Boolean(active)}
              />
            );
          })}
        </div>

        <div className="my-4 border-t border-[var(--border)]" />

        <div className="flex flex-col gap-0.5">
          {secondary.map((item) => (
            <NavButton
              key={item.label}
              href={item.href}
              label={item.label}
              icon={item.icon}
              active={false}
            />
          ))}
        </div>
      </nav>

      <ProfileCard />
    </aside>
  );
}
