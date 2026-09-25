import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { skillColumns, skillLevelTone, type CompetencyRow } from "@/lib/data/skills";
import type { StatusTone } from "@/lib/types";

const dotStyles: Record<StatusTone, string> = {
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500",
  info: "bg-blue-500",
  neutral: "bg-slate-400",
};

const textStyles: Record<StatusTone, string> = {
  success: "text-emerald-700",
  warning: "text-amber-700",
  danger: "text-rose-700",
  info: "text-blue-700",
  neutral: "text-slate-600",
};

export function CompetencyMatrixTable({ rows }: { rows: CompetencyRow[] }) {
  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[960px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="py-3 pr-3 font-medium">Department / Role</th>
            {skillColumns.map((col) => (
              <th key={col} className="py-3 pr-3 font-medium">
                {col}
              </th>
            ))}
            <th className="py-3 pr-3 font-medium">Avg Score</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50/60">
              <td className="py-3 pr-3 font-medium text-ink-900">{row.department}</td>
              {row.levels.map((level, idx) => {
                const tone = skillLevelTone[level];
                return (
                  <td key={idx} className="py-3 pr-3">
                    <span className={cn("flex items-center gap-1.5 whitespace-nowrap text-sm font-medium", textStyles[tone])}>
                      <span className={cn("h-2 w-2 flex-none rounded-full", dotStyles[tone])} />
                      {level}
                    </span>
                  </td>
                );
              })}
              <td className="py-3 pr-3 font-semibold text-ink-900">{row.avgScore.toFixed(1)}</td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${row.department}`}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
