import { ArrowUp, ArrowDown } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Sparkline } from "@/components/charts/Sparkline";
import { cn } from "@/lib/utils";
import type { StatusTone } from "@/lib/types";
import type { LoadMetric } from "@/lib/data/infrastructureHealth";

const toneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-violet-50 text-violet-600",
};

const trendTextTone: Record<StatusTone, string> = {
  success: "text-emerald-600",
  warning: "text-amber-600",
  danger: "text-rose-600",
  info: "text-blue-600",
  neutral: "text-slate-500",
};

const sparklineColor: Record<StatusTone, string> = {
  success: "#22c55e",
  warning: "#f59e0b",
  danger: "#ef4444",
  info: "#3b82f6",
  neutral: "#8b5cf6",
};

export function SystemLoadUsageCard({ metrics }: { metrics: LoadMetric[] }) {
  return (
    <Card>
      <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">System Load &amp; Usage</h3>
        <button type="button" className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
          View Details
          <span aria-hidden>&rarr;</span>
        </button>
      </div>
      <p className="mb-4 text-sm text-slate-500">Real-time infrastructure resource utilization across all regions.</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trendDirection === "up" ? ArrowUp : ArrowDown;
          return (
            <div key={metric.id} className="rounded-lg border border-slate-100 p-3.5">
              <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", toneStyles[metric.iconTone])}>
                <Icon className="h-4.5 w-4.5" />
              </span>
              <p className="mt-2 text-xs text-slate-500">{metric.label}</p>
              <p className="text-lg font-bold text-ink-900">{metric.value}</p>
              <Sparkline data={metric.sparkline} color={sparklineColor[metric.trendTone]} />
              <p className={cn("mt-1 flex items-center gap-1 text-xs font-medium", trendTextTone[metric.trendTone])}>
                <TrendIcon className="h-3 w-3" />
                {metric.trend}
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
