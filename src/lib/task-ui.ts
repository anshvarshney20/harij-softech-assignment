/** Display metadata aligned with ConsultOpen mock content. */
export const TASK_UI: Record<
  string,
  { tag: string; meta?: string; scoreLabel?: string }
> = {
  t1: { tag: "Intro" },
  t2: { tag: "Policy" },
  t3: { tag: "Science" },
  t4: { tag: "Maths", scoreLabel: "98% Score" },
  t5: { tag: "Video", meta: "10 Mins" },
  t6: { tag: "Habit" },
};
