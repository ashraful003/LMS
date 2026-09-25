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
  /** Grid layout only: renders this tile filled with the brand color instead of the default white/bordered tile. */
  primary?: boolean;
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
  /** Optional caption rendered under the title, e.g. "Common administrative actions." */
  subtitle?: string;
  actions: QuickAction[];
  /** "grid" (2x2 icon tiles, default) or "list" (vertical rows with a chevron). */
  layout?: "grid" | "list";
  /** Grid layout only: 2 (sidebar-width card, default) or 4 (a full-width row of tiles). */
  columns?: 2 | 4;
}

export function QuickActionsCard({ title = "Quick Actions", subtitle, actions, layout = "grid", columns = 2 }: QuickActionsCardProps) {
  return (
    <Card>
      {subtitle ? (
        <div className="mb-4">
          <h3 className="text-base font-semibold text-ink-900">{title}</h3>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
      ) : (
        <CardHeader title={title} />
      )}
      {layout === "grid" ? (
        <div className={cn("grid grid-cols-2 gap-3", columns === 4 && "sm:grid-cols-4")}>
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                className={cn(
                  "flex flex-col items-start gap-2.5 rounded-lg border p-3.5 text-left transition-colors",
                  action.primary
                    ? "border-brand-600 bg-brand-600 hover:bg-brand-700"
                    : "border-slate-100 hover:border-brand-200 hover:bg-brand-50/40",
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg",
                    action.primary ? "bg-white/15 text-white" : toneStyles[action.tone],
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span>
                  <span className={cn("block text-sm font-semibold", action.primary ? "text-white" : "text-ink-900")}>{action.title}</span>
                  <span className={cn("block text-xs", action.primary ? "text-brand-100" : "text-slate-500")}>{action.subtitle}</span>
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
