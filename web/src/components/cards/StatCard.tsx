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

export function StatCard({ data }: { data: StatCardData }) {
  const Icon = (icons[data.icon as keyof typeof icons] as LucideIcon) ?? icons.Circle;
  const TrendIcon = data.trend?.direction === "down" ? ArrowDown : ArrowUp;

  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-card">
      <span className={cn("flex h-11 w-11 flex-none items-center justify-center rounded-lg", toneStyles[data.iconTone])}>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm leading-snug text-slate-500">{data.label}</p>
        <p className="mt-0.5 text-2xl font-bold leading-tight text-ink-900">{data.value}</p>
        {data.trend && (
          <p className={cn("mt-1 flex items-start gap-1 text-xs font-medium leading-snug", trendStyles[data.trend.direction])}>
            <TrendIcon className="mt-0.5 h-3 w-3 flex-none" />
            <span>{data.trend.label}</span>
          </p>
        )}
        {data.helperText && <p className="mt-1 text-xs leading-snug text-slate-400">{data.helperText}</p>}
      </div>
    </div>
  );
}
