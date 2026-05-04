"use client";

import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { useMemo } from "react";
import { usePersistedTasks } from "@/hooks/usePersistedTasks";
import { completedCount, firstActiveTaskIndex, progressPercent } from "@/lib/session";
import { BuildBasicsTaskRows } from "@/components/tasks/BuildBasicsTaskRows";
import { ConsultOpenAIWidget } from "./ConsultOpenAIWidget";
import { LinearProgress } from "@/components/session/LinearProgress";

const mindGym = [
  { title: "Breathing Exercises", desc: "Calm and relax", time: "5–15 mins", bg: "bg-sky-50 text-sky-800 border-sky-100" },
  { title: "Focus Exercises", desc: "Boost concentration", time: "10–15 mins", bg: "bg-amber-50 text-amber-900 border-amber-100" },
  { title: "Muscle Relaxation", desc: "Release body tension", time: "25–30 mins", bg: "bg-violet-50 text-violet-900 border-violet-100" },
  { title: "Study Focus Reset", desc: "Sharpen your mind", time: "2 mins", bg: "bg-pink-50 text-pink-900 border-pink-100" },
];

const weekBars = [40, 55, 48, 62, 70, 20, 15];

export function DashboardHome() {
  const { tasks, toggleTaskAt } = usePersistedTasks();
  const done = completedCount(tasks);
  const pct = progressPercent(tasks);
  const activeIdx = firstActiveTaskIndex(tasks);
  const focusTitle =
    activeIdx >= 0 ? (tasks[activeIdx]?.title ?? "Study Motion and Energy Concepts") : "All caught up!";

  const greeting = useMemo(() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning, Alex!";
    if (h < 17) return "Good afternoon, Alex!";
    return "Good evening, Alex!";
  }, []);

  const roadmapPct = Math.min(95, 35 + Math.round((done / tasks.length) * 30));

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-[var(--teal)] sm:text-3xl">
              {greeting}{" "}
              <span aria-hidden>👋</span>
            </h1>
            <div className="mt-3 rounded-2xl border border-[var(--quote-border)] bg-[var(--quote-bg)] px-4 py-3 text-sm italic leading-relaxed text-[#027a48]">
              “The future belongs to those who believe in the beauty of their dreams.” — Eleanor
              Roosevelt
            </div>
          </div>

          <ConsultOpenAIWidget />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-[var(--text)]">Today&apos;s Focus!</h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{focusTitle}</p>
              <ul className="mt-4 space-y-3">
                <li className="flex gap-2 text-sm text-[var(--text)]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--teal)] text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  Understand speed, velocity, and acceleration
                </li>
                <li className="flex gap-2 text-sm text-[var(--text-muted)]">
                  <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-[var(--border-strong)]" />
                  Solve 5–10 basic numerical problems
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-[var(--quote-border)] bg-[var(--quote-bg)] p-5 shadow-sm">
              <p className="text-sm font-semibold text-[#027a48]">You Are Calm Today</p>
              <p className="mt-2 text-xs leading-relaxed text-[#027a48]/90">
                Keep a 30-minute deep-focus block on your calendar. Small wins compound faster than
                marathon nights.
              </p>
              <div className="mt-4 flex justify-end">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/70 text-3xl shadow-inner">
                  🤖
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[var(--text)]">Career Roadmap</h3>
              <Link href="/sessions" className="text-xs font-semibold text-[var(--teal)] hover:underline">
                View Full Roadmap
              </Link>
            </div>
            <RoadmapStepper done={done} total={tasks.length} />
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
                <span>Next Milestone: Strengthen Concepts</span>
                <span className="tabular-nums text-[var(--text)]">{roadmapPct}%</span>
              </div>
              <LinearProgress value={roadmapPct} />
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-[var(--text)]">Build Basics</h3>
            <BuildBasicsTaskRows tasks={tasks} onToggle={toggleTaskAt} />
          </div>

          <div>
            <h3 className="mb-3 text-lg font-semibold text-[var(--text)]">Mind Gym</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {mindGym.map((c) => (
                <div
                  key={c.title}
                  className={`flex flex-col rounded-2xl border p-4 shadow-sm ${c.bg}`}
                >
                  <p className="text-sm font-semibold">{c.title}</p>
                  <p className="mt-1 text-xs opacity-90">{c.desc}</p>
                  <p className="mt-2 text-[11px] font-medium opacity-80">{c.time}</p>
                  <button
                    type="button"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--teal)]"
                  >
                    Start <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="w-full shrink-0 space-y-4 lg:w-[300px]">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-[var(--text)]">Mood &amp; Activity Trends</h3>
            <div className="mt-4 flex h-40 justify-between gap-1.5">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => {
                const h = weekBars[i] ?? 12;
                return (
                  <div key={d} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                    <div className="flex h-[calc(100%-1.25rem)] w-full max-w-[28px] flex-col justify-end">
                      <div
                        className="w-full rounded-md bg-gradient-to-t from-violet-400 via-emerald-400 to-rose-400 opacity-90"
                        style={{ height: `${h}%`, minHeight: "6px" }}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-[var(--text-muted)]">{d}</span>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-[11px] font-medium leading-snug text-rose-700">
              Your mood this week suggests increased stress related to your future.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-[var(--text)]">Recommended for You</h3>
            <div className="mt-4 flex gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-page)] p-3">
              <div className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-[var(--pink)] to-[#f97316]" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--text)]">Mukund Tyagi</p>
                <p className="text-xs text-[var(--text-muted)]">Student Wellbeing Therapist</p>
                <p className="mt-1 text-xs font-semibold text-[#F79009]">Rating 4.0 ★</p>
              </div>
            </div>
            <button
              type="button"
              className="mt-4 flex h-11 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#e94e89] to-[#f97316] text-sm font-semibold text-white shadow-sm"
            >
              Book a Therapy Session &gt;
            </button>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-[var(--text)]">Skills Progress</h3>
            <div className="mt-4 space-y-4">
              <div>
                <div className="mb-1 flex justify-between text-xs font-medium text-[var(--text-muted)]">
                  <span>Math Problem Solving</span>
                  <span>80%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--progress-track)]">
                  <div className="h-full w-[80%] rounded-full bg-emerald-500" />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs font-medium text-[var(--text-muted)]">
                  <span>Science Concepts</span>
                  <span>{Math.min(95, 55 + Math.round(pct / 3))}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--progress-track)]">
                  <div
                    className="h-full rounded-full bg-[var(--teal)]"
                    style={{ width: `${Math.min(95, 55 + Math.round(pct / 3))}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function RoadmapStepper({ done, total }: { done: number; total: number }) {
  const steps = ["Build Basics", "Strengthen Concepts", "Score in Boards", "PCM Stream"];
  const basicsComplete = done >= total && total > 0;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((label, i) => {
        const complete = i === 0 && basicsComplete;
        const current =
          (i === 0 && !basicsComplete) || (i === 1 && basicsComplete) || (i > 1 && false);
        return (
          <div key={label} className="flex min-w-0 flex-1 items-center gap-2">
            <div
              className={[
                "flex h-9 min-w-[2.25rem] items-center justify-center rounded-full border text-xs font-bold",
                complete
                  ? "border-[var(--teal)] bg-[var(--teal)] text-white"
                  : current
                    ? "border-[var(--teal)] bg-[var(--teal-soft)] text-[var(--teal)]"
                    : "border-[var(--border)] bg-[var(--bg-page)] text-[var(--text-muted)]",
              ].join(" ")}
            >
              {complete ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
            </div>
            <span
              className={`hidden truncate text-xs font-semibold sm:inline ${current || complete ? "text-[var(--text)]" : "text-[var(--text-muted)]"}`}
            >
              {label}
            </span>
            {i < steps.length - 1 ? (
              <div className="hidden h-px w-6 shrink-0 bg-[var(--border)] sm:block" aria-hidden />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
