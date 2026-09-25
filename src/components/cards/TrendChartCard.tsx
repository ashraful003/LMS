import type { ReactNode } from "react";
import { Card } from "@/components/common/Card";

interface TrendChartCardProps {
  title: string;
  description: string;
  value: string;
  trend: string;
  children: ReactNode;
}

export function TrendChartCard({ title, description, value, trend, children }: TrendChartCardProps) {
  return (
    <Card>
      <div className="mb-1 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">{title}</h3>
        <button type="button" className="flex flex-none items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
          View Details
          <span aria-hidden>&rarr;</span>
        </button>
      </div>
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <p className="text-sm text-slate-500">{description}</p>
        <div className="flex-none text-right">
          <p className="text-2xl font-bold leading-tight text-ink-900">{value}</p>
          <p className="text-xs font-medium text-emerald-600">{trend}</p>
        </div>
      </div>
      {children}
    </Card>
  );
}
