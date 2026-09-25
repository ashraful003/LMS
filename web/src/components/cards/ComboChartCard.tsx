import type { ReactNode } from "react";
import { Card } from "@/components/common/Card";
import { ComboChart } from "@/components/charts/ComboChart";

interface ComboChartCardProps {
  title: string;
  labels: string[];
  bars: { id: string; label: string; color: string; values: number[] }[];
  /** Optional overlaid trend line. Omit for a pure grouped-bar chart. */
  line?: { label: string; color: string; values: number[] };
  barMax: number;
  /** Overrides the default "View Details" link, e.g. a period-select dropdown. */
  headerAction?: ReactNode;
}

export function ComboChartCard({ title, labels, bars, line, barMax, headerAction }: ComboChartCardProps) {
  return (
    <Card>
      <div className="mb-1 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">{title}</h3>
        {headerAction ?? (
          <button type="button" className="text-sm font-medium text-brand-600 hover:text-brand-700">
            View Details
          </button>
        )}
      </div>
      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
        {bars.map((bar) => (
          <span key={bar.id} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: bar.color }} />
            {bar.label}
          </span>
        ))}
        {line && (
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-0 w-4 border-t-2" style={{ borderColor: line.color }} />
            {line.label}
          </span>
        )}
      </div>
      <ComboChart labels={labels} bars={bars} line={line} barMax={barMax} />
    </Card>
  );
}
