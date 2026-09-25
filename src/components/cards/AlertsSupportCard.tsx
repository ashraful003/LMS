"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import * as icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { cn } from "@/lib/utils";
import { alertSeverityTone, alertCategoryCounts, type PlatformAlert, type AlertCategory } from "@/lib/data/platformAdmin";

const categories = Object.keys(alertCategoryCounts) as AlertCategory[];

export function AlertsSupportCard({ items }: { items: PlatformAlert[] }) {
  const [active, setActive] = useState<AlertCategory>("Support Tickets");

  return (
    <Card>
      <CardHeader title="Alerts & Support" action={<ViewAllLink label="View All" />} />
      <div className="mb-4 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={cn(
              "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              active === category ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200",
            )}
          >
            {category}
            <span
              className={cn(
                "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold",
                active === category ? "bg-white/20 text-white" : "bg-white text-slate-600",
              )}
            >
              {alertCategoryCounts[category]}
            </span>
          </button>
        ))}
      </div>
      <ul className="space-y-3.5">
        {items.map((item) => {
          const Icon = (icons[item.icon] as LucideIcon) ?? icons.Circle;
          return (
            <li key={item.id} className="flex items-start gap-3">
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-rose-50 text-rose-500">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink-900">{item.title}</p>
                <p className="truncate text-xs text-slate-500">{item.subtitle}</p>
              </div>
              <div className="flex flex-none items-center gap-2">
                <span className="text-xs text-slate-400">{item.meta}</span>
                <Badge label={item.severity} tone={alertSeverityTone[item.severity]} withDot={false} />
                <ChevronRight className="h-4 w-4 text-slate-300" />
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
