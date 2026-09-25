import { Card } from "@/components/common/Card";
import { cn } from "@/lib/utils";
import type { StatusTone } from "@/lib/types";
import type { SystemHealthTile } from "@/lib/data/platformAdmin";

const toneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-violet-50 text-violet-600",
};

export function SystemHealthCard({ tiles }: { tiles: SystemHealthTile[] }) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">System Health</h3>
        <span className="flex items-center gap-1.5 text-sm text-emerald-600">
          <span className="h-2 w-2 flex-none rounded-full bg-emerald-500" />
          All systems operational
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {tiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <div key={tile.id} className="rounded-lg border border-slate-100 p-3.5">
              <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", toneStyles[tile.tone])}>
                <Icon className="h-4.5 w-4.5" />
              </span>
              <p className="mt-2 text-xs text-slate-500">{tile.label}</p>
              <p className="text-lg font-bold text-ink-900">{tile.value}</p>
              <p className="text-xs text-slate-500">{tile.statusLine}</p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
