interface MiniBarChartProps {
  data: { label: string; value: number }[];
}

export function MiniBarChart({ data }: MiniBarChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex h-32 items-end justify-between gap-3">
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <span className="text-xs font-semibold text-ink-900">{d.value}</span>
          <div className="flex h-20 w-full items-end rounded-md bg-slate-50">
            <div
              className="w-full rounded-md bg-brand-500"
              style={{ height: `${(d.value / max) * 100}%` }}
            />
          </div>
          <span className="text-[11px] text-slate-400">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
