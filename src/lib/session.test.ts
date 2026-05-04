import { describe, expect, it } from "vitest";
import {
  DEFAULT_TASKS,
  completedCount,
  isTaskUnlocked,
  normalizeTasks,
  progressPercent,
  sessionPhase,
} from "./session";

function tasksFrom(
  flags: boolean[]
): { id: string; title: string; completed: boolean }[] {
  return flags.map((completed, i) => ({
    id: `x${i}`,
    title: `Task ${i}`,
    completed,
  }));
}

describe("progressPercent", () => {
  it("returns 0 for empty list", () => {
    expect(progressPercent([])).toBe(0);
  });

  it("rounds to whole percent", () => {
    const three = tasksFrom([true, false, false]);
    expect(progressPercent(three)).toBe(33);
    expect(progressPercent(tasksFrom([true, true, false]))).toBe(67);
    expect(progressPercent(tasksFrom([true, true, true]))).toBe(100);
  });
});

describe("sessionPhase", () => {
  it("maps completion counts to phases", () => {
    const t = DEFAULT_TASKS;
    expect(sessionPhase(t.map((x) => ({ ...x, completed: false })))).toBe("start");
    expect(sessionPhase(t.map((x, i) => ({ ...x, completed: i === 0 })))).toBe("continue");
    expect(sessionPhase(t.map((x) => ({ ...x, completed: true })))).toBe("completed");
  });
});

describe("isTaskUnlocked", () => {
  it("locks until previous is complete", () => {
    const t = DEFAULT_TASKS.map((x, i) => ({ ...x, completed: i < 2 }));
    expect(isTaskUnlocked(t, 0)).toBe(true);
    expect(isTaskUnlocked(t, 1)).toBe(true);
    expect(isTaskUnlocked(t, 2)).toBe(true);
    const locked = DEFAULT_TASKS.map((x, i) => ({ ...x, completed: i < 1 }));
    expect(isTaskUnlocked(locked, 1)).toBe(true);
    expect(isTaskUnlocked(locked, 2)).toBe(false);
  });
});

describe("normalizeTasks", () => {
  it("falls back to defaults for bad input", () => {
    expect(normalizeTasks(null)).toEqual(DEFAULT_TASKS);
    expect(normalizeTasks({})).toEqual(DEFAULT_TASKS);
  });

  it("merges completed flags by id", () => {
    const merged = normalizeTasks([
      { id: "t1", completed: true },
      { id: "t3", completed: true },
    ]);
    expect(merged.find((x) => x.id === "t1")?.completed).toBe(true);
    expect(merged.find((x) => x.id === "t2")?.completed).toBe(false);
    expect(merged.find((x) => x.id === "t3")?.completed).toBe(true);
  });
});

describe("completedCount", () => {
  it("counts completed rows", () => {
    expect(completedCount(DEFAULT_TASKS)).toBe(0);
    expect(completedCount(DEFAULT_TASKS.map((x) => ({ ...x, completed: true })))).toBe(6);
  });
});
