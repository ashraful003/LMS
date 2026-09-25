import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StatusTone } from "@/lib/types";

const toneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-violet-50 text-violet-600",
};

interface StatTileCardProps {
  icon: LucideIcon;
  iconTone?: StatusTone;
  label: string;
  value: string;
  /** Custom bottom content: a plain caption, a tone-colored note, or a progress bar. */
  children?: ReactNode;
}

export function StatTileCard({ icon: Icon, iconTone = "info", label, value, children }: StatTileCardProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-card">
      <span className={cn("flex h-11 w-11 flex-none items-center justify-center rounded-lg", toneStyles[iconTone])}>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm leading-snug text-slate-500">{label}</p>
        <p className="mt-0.5 text-2xl font-bold leading-tight text-ink-900">{value}</p>
        {children}
      </div>
    </div>
  );
}
