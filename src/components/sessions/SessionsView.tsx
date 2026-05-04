"use client";

import { BookOpen, ExternalLink, Lock, MapPin } from "lucide-react";
import { usePersistedTasks } from "@/hooks/usePersistedTasks";
import { completedCount, progressPercent } from "@/lib/session";
import { BuildBasicsTaskRows } from "@/components/tasks/BuildBasicsTaskRows";
import { JourneyDonut } from "@/components/widgets/JourneyDonut";
import { LinearProgress } from "@/components/session/LinearProgress";

const lockedModules = [
  {
    title: "Strengthen Concepts",
    desc: "Deepen understanding with guided drills and spaced repetition.",
  },
  {
    title: "Score in Boards",
    desc: "Exam-style papers, analytics, and teacher-reviewed feedback.",
  },
  {
    title: "PCM Stream Selection",
    desc: "Compare PCM vs PCB with counsellor insights and aptitude signals.",
  },
];

export function SessionsView() {
  const { tasks, toggleTaskAt } = usePersistedTasks();
  const done = completedCount(tasks);
  const pct = progressPercent(tasks);
  const journeyPct = Math.min(100, Math.round((done / 6) * 100));

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-[var(--teal)]">
              <MapPin className="h-6 w-6" />
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                Sessions
              </h1>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
              Track your learning milestones and prepare for the PCM stream selection.
            </p>
          </div>

          <div className="relative pl-2">
            <div className="absolute bottom-2 left-[19px] top-8 w-px bg-[var(--border)]" aria-hidden />

            <div className="relative space-y-5">
              <div className="flex gap-4">
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--teal)] text-white shadow-md ring-4 ring-[var(--teal-soft)]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1 rounded-2xl border-2 border-[var(--teal)] bg-[var(--surface)] p-5 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-semibold text-[var(--text)]">Build Basics</h2>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">
                        Foundational motion, energy, and study routines before advanced prep.
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--teal-soft)] px-3 py-1 text-xs font-semibold text-[var(--teal)]">
                      In Progress
                    </span>
                  </div>

                  <div className="mt-5 space-y-2">
                    <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
                      <span>
                        {done} of {tasks.length} tasks completed
                      </span>
                      <span className="tabular-nums text-[var(--text)]">{pct}%</span>
                    </div>
                    <LinearProgress value={pct} />
                  </div>

                  <div className="mt-6">
                    <BuildBasicsTaskRows
                      tasks={tasks}
                      onToggle={toggleTaskAt}
                      showDecorativeLocked
                    />
                  </div>
                </div>
              </div>

              {lockedModules.map((m) => (
                <div key={m.title} className="flex gap-4 opacity-80">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]">
                    <Lock className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1 rounded-2xl border border-[var(--border)] bg-[#fcfcfd] p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-semibold text-[var(--text-muted)]">{m.title}</h3>
                        <p className="mt-1 text-sm text-[var(--text-muted)]">{m.desc}</p>
                      </div>
                      <span className="rounded-full bg-[var(--bg-page)] px-3 py-1 text-xs font-semibold text-[var(--text-muted)]">
                        Locked
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 space-y-4 lg:w-[320px]">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
              <span className="text-lg">⚙️</span>
              Journey Progress
            </div>
            <JourneyDonut value={journeyPct} />
            <div className="mt-4 grid grid-cols-2 gap-3 text-center text-xs font-medium text-[var(--text-muted)]">
              <div className="rounded-xl bg-[var(--bg-page)] px-2 py-3">
                <p className="text-lg font-bold text-[var(--text)]">{done}</p>
                Tasks Done
              </div>
              <div className="rounded-xl bg-[var(--bg-page)] px-2 py-3">
                <p className="text-lg font-bold text-[var(--text)]">1</p>
                Milestones
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
              <span className="text-emerald-500">✦</span>
              Special Recommendation
            </div>
            <p className="text-sm font-semibold text-[var(--text)]">Need Help Planning?</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
              Book a counsellor to translate goals into a weekly plan that fits your board exam
              timeline.
            </p>
            <div className="mt-4 flex gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-page)] p-3">
              <div className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-[var(--teal)] to-[#6366f1]" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--text)]">Mukund Tyagi</p>
                <p className="text-xs text-[var(--text-muted)]">Academic Planner & Counsellor</p>
                <p className="mt-1 text-xs font-semibold text-[#F79009]">Rating 4.2 ★</p>
              </div>
            </div>
            <button
              type="button"
              className="mt-4 flex h-11 w-full items-center justify-center rounded-xl bg-[var(--teal)] text-sm font-semibold text-white hover:bg-[var(--teal-hover)]"
            >
              Book a Session →
            </button>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
              <BookOpen className="h-4 w-4 text-[var(--teal)]" />
              Quick Learning Resources
            </div>
            <ResourceRow
              icon="▶"
              tone="red"
              title="Motion & Energy Explained in 10 Minutes"
              subtitle="Channel: Khan Academy"
              action={<ExternalLink className="h-4 w-4" />}
            />
            <ResourceRow
              icon="PDF"
              tone="rose"
              title="Motion & Energy Pdf"
              subtitle="NCERT"
              action={<span className="text-xs font-bold text-[var(--text-muted)]">⭳</span>}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

function ResourceRow({
  icon,
  tone,
  title,
  subtitle,
  action,
}: {
  icon: string;
  tone: "red" | "rose";
  title: string;
  subtitle: string;
  action: React.ReactNode;
}) {
  const bg = tone === "red" ? "bg-red-50 text-red-600" : "bg-rose-50 text-rose-600";
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-3">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${bg}`}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[var(--text)]">{title}</p>
        <p className="text-xs text-[var(--text-muted)]">{subtitle}</p>
      </div>
      <button
        type="button"
        className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--bg-page)]"
        aria-label="Open resource"
      >
        {action}
      </button>
    </div>
  );
}
