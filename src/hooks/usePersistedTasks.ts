"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  DEFAULT_TASKS,
  STORAGE_KEY_TASKS,
  normalizeTasks,
} from "@/lib/session";
import type { TaskItem } from "@/lib/types";

const listeners = new Set<() => void>();

/** React requires getSnapshot to return the same reference when store data is unchanged. */
let cacheKey: string | undefined;
let snapshotTasks: TaskItem[] = DEFAULT_TASKS;

function emit() {
  listeners.forEach((l) => l());
}

function readTasks(): TaskItem[] {
  if (typeof window === "undefined") return DEFAULT_TASKS;
  let raw: string | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY_TASKS);
  } catch {
    return DEFAULT_TASKS;
  }

  const key = raw === null ? "<null>" : raw;
  if (key === cacheKey) return snapshotTasks;

  cacheKey = key;
  if (raw === null) {
    snapshotTasks = DEFAULT_TASKS;
  } else {
    try {
      snapshotTasks = normalizeTasks(JSON.parse(raw));
    } catch {
      snapshotTasks = DEFAULT_TASKS;
    }
  }
  return snapshotTasks;
}

function writeTasks(tasks: TaskItem[]) {
  const serialized = JSON.stringify(tasks);
  try {
    localStorage.setItem(STORAGE_KEY_TASKS, serialized);
  } catch {
    /* ignore quota */
  }
  cacheKey = serialized;
  snapshotTasks = tasks;
  emit();
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  listeners.add(onStoreChange);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY_TASKS || e.key === null) {
      cacheKey = undefined;
      onStoreChange();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function usePersistedTasks() {
  const tasks = useSyncExternalStore(subscribe, readTasks, () => DEFAULT_TASKS);

  const updateTasks = useCallback((updater: (prev: TaskItem[]) => TaskItem[]) => {
    writeTasks(updater(readTasks()));
  }, []);

  const toggleTaskAt = useCallback(
    (index: number, unlocked: boolean) => {
      if (!unlocked) return;
      updateTasks((prev) => {
        const current = prev[index];
        if (!current) return prev;
        const nextCompleted = !current.completed;
        return prev.map((t, i) => {
          if (i < index) return t;
          if (i === index) return { ...t, completed: nextCompleted };
          if (nextCompleted === false && i > index) return { ...t, completed: false };
          return t;
        });
      });
    },
    [updateTasks]
  );

  return { tasks, toggleTaskAt };
}
