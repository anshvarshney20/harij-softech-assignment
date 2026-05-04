type Props = { value: number; label?: string };

export function LinearProgress({ value, label }: Props) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full">
      {label ? (
        <div className="mb-2 flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
          <span>{label}</span>
          <span className="tabular-nums text-[var(--text)]">{clamped}%</span>
        </div>
      ) : null}
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-[var(--progress-track)]"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-[var(--teal)] transition-[width] duration-500 ease-out"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
