import { Lightbulb, type LucideIcon } from "lucide-react";
import { Card, ViewAllLink } from "@/components/common/Card";
import { cn } from "@/lib/utils";
import type { StatusTone } from "@/lib/types";

export interface Insight {
  id: string;
  icon: LucideIcon;
  tone: StatusTone;
  headline: string;
  description: string;
}

const toneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-violet-50 text-violet-600",
};

export function TopInsightsCard({ items }: { items: Insight[] }) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-semibold text-ink-900">
          <Lightbulb className="h-4 w-4 text-brand-500" />
          Top Insights
        </h3>
        <ViewAllLink />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="flex items-start gap-3 rounded-lg border border-slate-100 p-3.5">
              <span className={cn("flex h-10 w-10 flex-none items-center justify-center rounded-lg", toneStyles[item.tone])}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-base font-bold text-ink-900">{item.headline}</p>
                <p className="text-xs leading-snug text-slate-500">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
