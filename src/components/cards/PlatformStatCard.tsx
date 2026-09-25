import { ChevronRight, type LucideIcon } from "lucide-react";
import { ProgressBar } from "@/components/common/ProgressBar";
import { cn } from "@/lib/utils";
import type { StatusTone } from "@/lib/types";

const toneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-violet-50 text-violet-600",
};

const noteTextTone: Record<StatusTone, string> = {
  success: "text-emerald-600",
  warning: "text-amber-600",
  danger: "text-rose-600",
  info: "text-blue-600",
  neutral: "text-slate-500",
};

interface PlatformStatCardProps {
  icon: LucideIcon;
  iconTone?: StatusTone;
  label: string;
  value: string;
  /** Small green helper line under the value, e.g. "+3 this month". */
  helperText?: string;
  /** Renders a progress bar instead of the helper text, e.g. seat utilization. */
  progress?: number;
  /** Overrides helperText with a tone-colored icon+label line, e.g. "Renewal required" in red. */
  note?: { icon: LucideIcon; label: string; tone: StatusTone };
}

export function PlatformStatCard({ icon: Icon, iconTone = "info", label, value, helperText, progress, note }: PlatformStatCardProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-card">
      <span className={cn("flex h-11 w-11 flex-none items-center justify-center rounded-lg", toneStyles[iconTone])}>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center justify-between gap-2 text-sm leading-snug text-slate-500">
          {label}
          <ChevronRight className="h-4 w-4 flex-none text-slate-300" />
        </p>
        <p className="mt-0.5 text-2xl font-bold leading-tight text-ink-900">{value}</p>
        {progress !== undefined ? (
          <div className="mt-2 flex items-center gap-2">
            <ProgressBar value={progress} tone="info" className="flex-1" />
            <span className="flex-none text-xs font-medium text-slate-500">{progress}% utilization</span>
          </div>
        ) : note ? (
          <p className={cn("mt-1 flex items-center gap-1.5 text-xs font-medium leading-snug", noteTextTone[note.tone])}>
            <note.icon className="h-3.5 w-3.5 flex-none" />
            {note.label}
          </p>
        ) : (
          helperText && <p className="mt-1 text-xs leading-snug text-emerald-600">{helperText}</p>
        )}
      </div>
    </div>
  );
}
