import type { ReactNode } from "react";
import { Card } from "@/components/common/Card";
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart";

interface HorizontalBarChartCardProps {
  title: string;
  legendLabel?: string;
  data: { label: string; value: number; color?: string }[];
  max?: number;
  hideAxis?: boolean;
  formatValue?: (value: number) => string;
  headerAction?: ReactNode;
}

export function HorizontalBarChartCard({
  title,
  legendLabel,
  data,
  max = 100,
  hideAxis,
  formatValue,
  headerAction,
}: HorizontalBarChartCardProps) {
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
      {legendLabel && (
        <div className="mb-3 flex items-center gap-1.5 text-xs text-slate-500">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />
          {legendLabel}
        </div>
      )}
      <HorizontalBarChart data={data} max={max} hideAxis={hideAxis} formatValue={formatValue} />
    </Card>
  );
}
