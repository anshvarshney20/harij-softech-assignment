import { DashboardShell } from "@/components/shell/DashboardShell";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
