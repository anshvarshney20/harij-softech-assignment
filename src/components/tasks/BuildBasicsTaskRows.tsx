"use client";

import { Check, Lock } from "lucide-react";
import {
  completedCount,
  firstActiveTaskIndex,
  isTaskUnlocked,
} from "@/lib/session";
import { TASK_UI } from "@/lib/task-ui";
import type { TaskItem } from "@/lib/types";

type Props = {
  tasks: TaskItem[];
  onToggle: (index: number, unlocked: boolean) => void;
  showDecorativeLocked?: boolean;
};

export function BuildBasicsTaskRows({
  tasks,
  onToggle,
  showDecorativeLocked = false,
}: Props) {
  const activeIdx = firstActiveTaskIndex(tasks);
  const done = completedCount(tasks);

  return (
    <div className="flex flex-col gap-3">
      {showDecorativeLocked ? (
        <>
          <DecorativeLockedRow title="Orientation & platform tour" tag="Intro" />
          <DecorativeLockedRow title="Academic integrity & guidelines" tag="Policy" />
        </>
      ) : null}

      {tasks.map((task, index) => {
        const displayNumber = index + (showDecorativeLocked ? 3 : 1);
        const unlocked = isTaskUnlocked(tasks, index);
        const ui = TASK_UI[task.id] ?? { tag: "Task" };
        const isActive = unlocked && !task.completed && index === activeIdx;
        const isDone = task.completed;

        return (
          <div
            key={task.id}
            className={[
              "flex flex-col gap-3 rounded-2xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
              !unlocked
                ? "border-[var(--border)] bg-[#f9fafb] opacity-75"
                : isDone
                  ? "border-[var(--border)] bg-[var(--surface)]"
                  : isActive
                    ? "border-[var(--teal)] bg-[var(--teal-soft)] shadow-sm"
                    : "border-[var(--border)] bg-[var(--surface)]",
            ].join(" ")}
          >
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <input
                type="checkbox"
                className="mt-2 h-4 w-4 shrink-0 rounded border-[var(--border-strong)] text-[var(--teal)] focus:ring-[var(--teal)] disabled:opacity-40"
                checked={task.completed}
                disabled={!unlocked}
                onChange={() => onToggle(index, unlocked)}
                aria-label={`Mark task ${displayNumber} complete`}
              />
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs font-semibold text-[var(--text-muted)]">
                {displayNumber}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-[var(--text)]">{task.title}</p>
                  <span className="rounded-md bg-[var(--bg-page)] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                    {ui.tag}
                    {ui.meta ? ` • ${ui.meta}` : ""}
                  </span>
                </div>
                {!unlocked ? (
                  <p className="mt-1 text-xs text-[var(--text-muted)]">Complete the previous task to unlock.</p>
                ) : null}
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-end gap-3 pl-11 sm:pl-0">
              {!unlocked ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-page)] px-2.5 py-1 text-xs font-semibold text-[var(--text-muted)]">
                  <Lock className="h-3.5 w-3.5" />
                  Locked
                </span>
              ) : isDone ? (
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--teal)] text-white">
                    <Check className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                  {task.id === "t4" && ui.scoreLabel ? (
                    <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--teal)]">
                      {ui.scoreLabel}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-[var(--teal)]">Completed</span>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (!task.completed) onToggle(index, unlocked);
                  }}
                  className={[
                    "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                    isActive
                      ? "bg-[var(--teal)] text-white hover:bg-[var(--teal-hover)]"
                      : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--teal)]",
                  ].join(" ")}
                >
                  {isActive ? "Continue" : "Start"}
                </button>
              )}
            </div>
          </div>
        );
      })}

      <p className="text-right text-xs text-[var(--text-muted)]">
        {done} of {tasks.length} tasks completed
      </p>
    </div>
  );
}

function DecorativeLockedRow({ title, tag }: { title: string; tag: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[#f9fafb] px-4 py-3 opacity-80 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 flex-1 items-start gap-3 blur-[0.5px]">
        <div className="mt-0.5 h-8 w-8 shrink-0 rounded-full bg-[var(--border)]" />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--text-muted)]">{title}</p>
          <span className="mt-1 inline-block rounded-md bg-[var(--bg-page)] px-2 py-0.5 text-[11px] font-semibold uppercase text-[var(--text-muted)]">
            {tag}
          </span>
        </div>
      </div>
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-page)] px-2.5 py-1 text-xs font-semibold text-[var(--text-muted)]">
        <Lock className="h-3.5 w-3.5" />
        Locked
      </span>
    </div>
  );
}
