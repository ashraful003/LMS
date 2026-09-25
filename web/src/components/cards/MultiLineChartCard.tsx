import type { ReactNode } from "react";
import { Card, ViewAllLink } from "@/components/common/Card";
import { MultiLineChart, type LineSeries } from "@/components/charts/MultiLineChart";

interface MultiLineChartCardProps {
  title: string;
  /** Badge showing the latest value, e.g. "78%". Omit when using `headerAction` instead. */
  currentValue?: string;
  labels: string[];
  series: LineSeries[];
  max?: number;
  formatY?: (value: number) => string;
  /** Overrides the default value-badge + "View all" with e.g. a period-select dropdown. */
  headerAction?: ReactNode;
}

export function MultiLineChartCard({ title, currentValue, labels, series, max, formatY, headerAction }: MultiLineChartCardProps) {
  return (
    <Card>
      <div className="mb-1 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">{title}</h3>
        {headerAction ?? (
          <div className="flex items-center gap-2">
            {currentValue && (
              <span className="rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">{currentValue}</span>
            )}
            <ViewAllLink />
          </div>
        )}
      </div>
      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
        {series.map((s) => (
          <span key={s.id} className="flex items-center gap-1.5">
            <span
              className="inline-block h-0 w-4 flex-none border-t-2"
              style={{ borderColor: s.color, borderStyle: s.dashed ? "dashed" : "solid" }}
            />
            {s.label}
          </span>
        ))}
      </div>
      <MultiLineChart labels={labels} series={series} max={max} formatY={formatY} />
    </Card>
  );
}
