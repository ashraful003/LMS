import { ChevronRight, type LucideIcon } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { cn } from "@/lib/utils";
import type { StatusTone } from "@/lib/types";

export interface QuickAction {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  tone: StatusTone;
  /** Only rendered in the "list" layout, e.g. a pending-count badge. */
  badgeCount?: number;
}

const toneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-violet-50 text-violet-600",
};

interface QuickActionsCardProps {
  title?: string;
  actions: QuickAction[];
  /** "grid" (2x2 icon tiles, default) or "list" (vertical rows with a chevron). */
  layout?: "grid" | "list";
  /** Grid layout only: 2 (sidebar-width card, default) or 4 (a full-width row of tiles). */
  columns?: 2 | 4;
}

export function QuickActionsCard({ title = "Quick Actions", actions, layout = "grid", columns = 2 }: QuickActionsCardProps) {
  return (
    <Card>
      <CardHeader title={title} />
      {layout === "grid" ? (
        <div className={cn("grid grid-cols-2 gap-3", columns === 4 && "sm:grid-cols-4")}>
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                className="flex flex-col items-start gap-2.5 rounded-lg border border-slate-100 p-3.5 text-left transition-colors hover:border-brand-200 hover:bg-brand-50/40"
              >
                <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", toneStyles[action.tone])}>
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink-900">{action.title}</span>
                  <span className="block text-xs text-slate-500">{action.subtitle}</span>
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                className="flex items-center gap-3 rounded-lg p-2.5 text-left transition-colors hover:bg-slate-50"
              >
                <span className={cn("flex h-9 w-9 flex-none items-center justify-center rounded-lg", toneStyles[action.tone])}>
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-ink-900">{action.title}</span>
                  <span className="block truncate text-xs text-slate-500">{action.subtitle}</span>
                </span>
                {!!action.badgeCount && (
                  <span className="flex h-5 min-w-5 flex-none items-center justify-center rounded-full bg-rose-500 px-1.5 text-[11px] font-semibold text-white">
                    {action.badgeCount}
                  </span>
                )}
                <ChevronRight className="h-4 w-4 flex-none text-slate-300" />
              </button>
            );
          })}
        </div>
      )}
    </Card>
  );
}
