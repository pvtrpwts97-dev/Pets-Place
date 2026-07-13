export function ProgressThermometer({
  raised,
  goal,
}: {
  raised: number;
  goal: number;
}) {
  const pct = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;

  return (
    <div>
      <div className="thermometer-track h-4 w-full">
        <div className="thermometer-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-1 flex items-baseline justify-between font-body text-sm text-ink/70">
        <span className="font-semibold text-ink">
          ${raised.toLocaleString()} raised
        </span>
        <span>
          {pct}% of ${goal.toLocaleString()} goal
        </span>
      </div>
    </div>
  );
}
