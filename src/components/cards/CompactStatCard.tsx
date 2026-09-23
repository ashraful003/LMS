import * as icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StatCardData } from "@/lib/types";

const toneStyles = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-violet-50 text-violet-600",
};

const trendStyles = {
  up: "text-emerald-600",
  down: "text-rose-600",
};

/** Icon-left, trend-right stat card used on the Manage Training Programs screen. */
export function CompactStatCard({ data }: { data: StatCardData }) {
  const Icon = (icons[data.icon as keyof typeof icons] as LucideIcon) ?? icons.Circle;
  const TrendIcon = data.trend?.direction === "down" ? ArrowDown : ArrowUp;

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-white p-5 shadow-card">
      <div className="flex min-w-0 items-center gap-4">
        <span className={cn("flex h-12 w-12 flex-none items-center justify-center rounded-full", toneStyles[data.iconTone])}>
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-2xl font-bold leading-tight text-ink-900">{data.value}</p>
          <p className="text-sm leading-snug text-slate-500">{data.label}</p>
        </div>
      </div>
      {data.trend && (
        <div className="flex-none text-right">
          <p className={cn("flex items-center justify-end gap-1 text-sm font-semibold whitespace-nowrap", trendStyles[data.trend.direction])}>
            <TrendIcon className="h-3.5 w-3.5" />
            {data.trend.label.replace(/ (vs|from) last month/i, "").replace(/^\+/, "")}
          </p>
          <p className="whitespace-nowrap text-xs text-slate-400">vs last month</p>
        </div>
      )}
    </div>
  );
}
