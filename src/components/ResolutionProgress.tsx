interface Props {
  total: number;
  resolved: number;
  closed: number;
}

export default function ResolutionProgress({ total, resolved, closed }: Props) {
  const completed = resolved + closed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="mt-5 rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="font-semibold">Resolution progress</h2>
        <span className="text-sm font-semibold text-brand-700">{percentage}%</span>
      </div>
      <div
        role="progressbar"
        aria-label="Resolved and closed incidents"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        className="h-3 overflow-hidden rounded-full bg-slate-100"
      >
        <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${percentage}%` }} />
      </div>
      <p className="mt-2 text-sm text-slate-500">{completed} of {total} incidents resolved or closed</p>
    </section>
  );
}
