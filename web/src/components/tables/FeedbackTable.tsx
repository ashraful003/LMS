import { MoreHorizontal, Star } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { surveyStatusTone, type FeedbackSurvey } from "@/lib/data/feedback";

export function FeedbackTable({ rows }: { rows: FeedbackSurvey[] }) {
  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[860px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="py-3 pr-3 font-medium">Survey Name</th>
            <th className="py-3 pr-3 font-medium">Audience</th>
            <th className="py-3 pr-3 font-medium">Type</th>
            <th className="py-3 pr-3 font-medium">Responses</th>
            <th className="py-3 pr-3 font-medium">Avg Score</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="py-3 pr-3 font-medium">Due Date</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((survey) => (
            <tr key={survey.id} className="hover:bg-slate-50/60">
              <td className="py-3 pr-3 font-medium text-ink-900">{survey.name}</td>
              <td className="py-3 pr-3 text-slate-600">{survey.audience}</td>
              <td className="py-3 pr-3 text-slate-600">{survey.type}</td>
              <td className="py-3 pr-3 text-slate-600">{survey.responses}</td>
              <td className="py-3 pr-3">
                <span className="flex items-center gap-1 font-medium text-ink-900">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {survey.avgScore.toFixed(1)}
                </span>
              </td>
              <td className="py-3 pr-3">
                <Badge label={survey.status} tone={surveyStatusTone[survey.status]} />
              </td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{survey.dueDate}</td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${survey.name}`}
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
