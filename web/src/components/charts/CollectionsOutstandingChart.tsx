import type { CollectionsMonthRow } from "@/lib/data/platformBilling";

interface CollectionsOutstandingChartProps {
  collected: number;
  collectedPercent: number;
  outstanding: number;
  outstandingPercent: number;
  months: CollectionsMonthRow[];
}

export function CollectionsOutstandingChart({ collected, collectedPercent, outstanding, outstandingPercent, months }: CollectionsOutstandingChartProps) {
  const max = Math.max(...months.map((m) => m.collected + m.outstanding));

  return (
    <div className="rounded-lg border border-slate-100 p-4">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-ink-900">Collections vs Outstanding</h4>
      </div>
      <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-blue-700" />
          Collected
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-blue-200" />
          Outstanding
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-emerald-50 p-3">
          <p className="text-lg font-bold text-emerald-700">${collected.toLocaleString()}</p>
          <p className="text-xs text-emerald-600">Collected ({collectedPercent}%)</p>
        </div>
        <div className="rounded-lg bg-blue-50 p-3">
          <p className="text-lg font-bold text-blue-700">${outstanding.toLocaleString()}</p>
          <p className="text-xs text-blue-600">Outstanding ({outstandingPercent}%)</p>
        </div>
      </div>
      <div className="mt-4 flex h-24 items-stretch gap-2">
        {months.map((m) => (
          <div key={m.label} className="flex flex-1 flex-col items-center gap-1">
            <div className="flex w-full flex-1 flex-col justify-end gap-px">

              <div className="w-full rounded-sm bg-blue-200" style={{ height: `${(m.outstanding / max) * 100}%` }} />
              <div className="w-full rounded-sm bg-blue-700" style={{ height: `${(m.collected / max) * 100}%` }} />
            </div>
            <span className="text-[10px] text-slate-400">{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
