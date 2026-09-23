interface HorizontalBarChartProps {
  data: { label: string; value: number; color?: string }[];
  max?: number;
  color?: string;
  hideAxis?: boolean;
  formatValue?: (value: number) => string;
}

/** Simple horizontal bar chart with a shared 0..max axis, e.g. department comparisons. */
export function HorizontalBarChart({ data, max = 100, color = "#3b82f6", hideAxis = false, formatValue }: HorizontalBarChartProps) {
  const axisTicks = [0, max * 0.25, max * 0.5, max * 0.75, max];
  const valueLabel = (v: number) => (formatValue ? formatValue(v) : `${v}%`);

  return (
    <div className="w-full">
      <div className="space-y-3">
        {data.map((d) => (
          <div key={d.label} className="flex items-center gap-3">
            <span className="w-28 flex-none truncate text-sm text-slate-600 sm:w-32">{d.label}</span>
            <div className="relative h-4 flex-1 rounded bg-slate-50">
              <div
                className="h-full rounded"
                style={{ width: `${Math.min(100, (d.value / max) * 100)}%`, backgroundColor: d.color ?? color }}
              />
            </div>
            <span className="w-16 flex-none text-right text-sm font-semibold text-ink-900">{valueLabel(d.value)}</span>
          </div>
        ))}
      </div>
      {!hideAxis && (
        <div className="mt-2 flex justify-between pl-[7.5rem] text-xs text-slate-400 sm:pl-[8.5rem]">
          {axisTicks.map((t) => (
            <span key={t}>{valueLabel(t)}</span>
          ))}
        </div>
      )}
    </div>
  );
}
