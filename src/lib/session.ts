import type { SessionPhase, TaskItem } from "./types";

export const STORAGE_KEY_TASKS = "harij-softech:tasks-v1";

export const DEFAULT_TASKS: TaskItem[] = [
  { id: "t1", title: "Complete orientation warmup", completed: false },
  { id: "t2", title: "Review course guidelines", completed: false },
  { id: "t3", title: "Study Motion and Energy Concepts", completed: false },
  { id: "t4", title: "Solve 20 Maths Question Daily", completed: false },
  { id: "t5", title: "Watch a Science Concept Video", completed: false },
  { id: "t6", title: "Follow a Weekly Study Plan", completed: false },
];

export function isTaskUnlocked(tasks: TaskItem[], index: number): boolean {
  if (index <= 0) return true;
  return tasks[index - 1]?.completed === true;
}

export function completedCount(tasks: TaskItem[]): number {
  return tasks.filter((t) => t.completed).length;
}

export function progressPercent(tasks: TaskItem[]): number {
  if (tasks.length === 0) return 0;
  return Math.round((completedCount(tasks) / tasks.length) * 100);
}

export function sessionPhase(tasks: TaskItem[]): SessionPhase {
  const done = completedCount(tasks);
  if (done === 0) return "start";
  if (done === tasks.length) return "completed";
  return "continue";
}

/** Index of first unlocked incomplete task, or -1 if all complete. */
export function firstActiveTaskIndex(tasks: TaskItem[]): number {
  for (let i = 0; i < tasks.length; i++) {
    if (!isTaskUnlocked(tasks, i)) continue;
    if (!tasks[i]?.completed) return i;
  }
  return -1;
}

export function normalizeTasks(parsed: unknown): TaskItem[] {
  if (!Array.isArray(parsed)) return DEFAULT_TASKS;
  return DEFAULT_TASKS.map((def) => {
    const row = parsed.find(
      (p: unknown) =>
        typeof p === "object" &&
        p !== null &&
        "id" in p &&
        (p as { id: string }).id === def.id
    ) as { completed?: boolean } | undefined;
    return {
      ...def,
      completed: Boolean(row?.completed),
    };
  });
}
