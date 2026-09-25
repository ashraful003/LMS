import { ArrowRight } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { ProgressBar } from "@/components/common/ProgressBar";
import type { SeatBreakdownItem } from "@/lib/data/organizationDetail";

interface SeatUtilizationCardProps {
  used: number;
  total: number;
  percent: number;
  breakdown: SeatBreakdownItem[];
}

export function SeatUtilizationCard({ used, total, percent, breakdown }: SeatUtilizationCardProps) {
  return (
    <Card>
      <CardHeader title="Seat Utilization" action={<ViewAllLink />} />
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-2xl font-bold text-ink-900">
          {used.toLocaleString()} / {total.toLocaleString()}
        </span>
        <span className="text-sm font-medium text-slate-500">{percent}% utilized</span>
      </div>
      <ProgressBar value={percent} tone="info" className="h-2" />
      <ul className="mt-4 space-y-2.5">
        {breakdown.map((item) => (
          <li key={item.label} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-slate-600">
              <span className="h-2.5 w-2.5 flex-none rounded-full" style={{ backgroundColor: item.color }} />
              {item.label}
            </span>
            <span className="flex items-center gap-2 font-medium text-ink-900">
              {item.value.toLocaleString()}
              {item.percent !== undefined && <span className="text-slate-400">{item.percent}%</span>}
            </span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="mt-4 flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700"
      >
        Manage Seats
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </Card>
  );
}
