import { ChevronRight } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { cn } from "@/lib/utils";
import type { StatusTone } from "@/lib/types";
import type { KeyInsight } from "@/lib/data/globalReports";

const toneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-violet-50 text-violet-600",
};

export function KeyInsightsCard({ items }: { items: KeyInsight[] }) {
  return (
    <Card>
      <CardHeader title="Key Insights & Recommendations" action={<ViewAllLink label="View All" />} />
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id}>
            <button type="button" className="flex w-full items-start gap-3 rounded-lg p-2.5 text-left transition-colors hover:bg-slate-50">
              <span className={cn("flex h-9 w-9 flex-none items-center justify-center rounded-lg", toneStyles[item.tone])}>
                <item.icon className="h-4.5 w-4.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink-900">{item.title}</span>
                <span className="block text-xs leading-snug text-slate-500">{item.description}</span>
              </span>
              <ChevronRight className="mt-1 h-4 w-4 flex-none text-slate-300" />
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
