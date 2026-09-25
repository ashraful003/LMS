import type { ReactNode } from "react";
import { Card } from "@/components/common/Card";
import { BarChart } from "@/components/charts/BarChart";

interface BarChartCardProps {
  title: string;
  legendLabel: string;
  data: { label: string; value: number }[];
  max?: number;
  formatValue?: (value: number) => string;
  /** Overrides the default "View Details" link, e.g. a period-select dropdown. */
  headerAction?: ReactNode;
}

export function BarChartCard({ title, legendLabel, data, max, formatValue, headerAction }: BarChartCardProps) {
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
      <div className="mb-3 flex items-center gap-1.5 text-xs text-slate-500">
        <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />
        {legendLabel}
      </div>
      <BarChart data={data} max={max} formatValue={formatValue} />
    </Card>
  );
}
