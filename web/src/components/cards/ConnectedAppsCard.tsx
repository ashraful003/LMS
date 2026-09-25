import { MoreHorizontal } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { cn } from "@/lib/utils";
import type { StatusTone } from "@/lib/types";
import type { ConnectedApp } from "@/lib/data/settings";

const iconToneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-slate-100 text-slate-500",
};

export function ConnectedAppsCard({ title, apps }: { title: string; apps: ConnectedApp[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink label="Manage All" />} />
      <ul className="space-y-3.5">
        {apps.map((app) => {
          const Icon = app.icon;
          return (
            <li key={app.id} className="flex items-center gap-3">
              <span className={cn("flex h-9 w-9 flex-none items-center justify-center rounded-lg", iconToneStyles[app.iconTone])}>
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink-900">{app.name}</span>
              {app.connected ? (
                <>
                  <span className="flex flex-none items-center gap-1.5 text-xs text-emerald-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Connected
                  </span>
                  <button
                    type="button"
                    className="flex h-7 w-7 flex-none items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Options for ${app.name}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <>
                  <span className="flex flex-none items-center gap-1.5 text-xs text-slate-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                    Not Connected
                  </span>
                  <button type="button" className="flex-none text-xs font-semibold text-brand-600 hover:text-brand-700">
                    Connect
                  </button>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
