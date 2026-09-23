import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import { ProgramThumbnail } from "@/components/cards/ProgramThumbnail";
import { cn } from "@/lib/utils";
import type { TrainingProgram } from "@/lib/data/programs";

export function ProgramsTable({ rows }: { rows: TrainingProgram[] }) {
  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[880px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="py-3 pr-3 font-medium">Program Name</th>
            <th className="py-3 pr-3 font-medium">Category</th>
            <th className="py-3 pr-3 font-medium">Start Date</th>
            <th className="py-3 pr-3 font-medium">End Date</th>
            <th className="py-3 pr-3 font-medium">Enrolled</th>
            <th className="py-3 pr-3 font-medium">Completion</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((program) => (
            <tr key={program.id} className="hover:bg-slate-50/60">
              <td className="py-3 pr-3">
                <div className="flex items-center gap-3">
                  <ProgramThumbnail category={program.category} />
                  <div className="min-w-0">
                    <p className="font-medium text-ink-900">{program.name}</p>
                    <p className="truncate text-xs text-slate-500">{program.description}</p>
                  </div>
                </div>
              </td>
              <td className="py-3 pr-3">
                <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-medium", program.categoryColor)}>
                  {program.category}
                </span>
              </td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-600">{program.startDate}</td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-600">{program.endDate}</td>
              <td className="py-3 pr-3 text-slate-600">{program.enrolled}</td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2">
                  <span className="w-9 flex-none font-medium text-ink-900">{program.completion}%</span>
                  <ProgressBar value={program.completion} tone={program.statusTone} className="w-20" />
                </div>
              </td>
              <td className="py-3 pr-3">
                <Badge label={program.status} tone={program.statusTone} />
              </td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${program.name}`}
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
