import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import type { CoursePerformanceRow } from "@/lib/data/reports";

export function CoursePerformanceCard({ title, rows }: { title: string; rows: CoursePerformanceRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title={title} action={<ViewAllLink />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-2.5 pr-3 font-medium">#</th>
              <th className="py-2.5 pr-3 font-medium">Course Name</th>
              <th className="py-2.5 pr-3 font-medium">Enrollments</th>
              <th className="py-2.5 pr-3 font-medium">Completion</th>
              <th className="py-2.5 pr-3 font-medium">Avg. Score</th>
              <th className="py-2.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row, idx) => (
              <tr key={row.name}>
                <td className="py-2.5 pr-3 text-slate-400">{idx + 1}</td>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{row.name}</td>
                <td className="py-2.5 pr-3 text-slate-600">{row.enrollments}</td>
                <td className="py-2.5 pr-3 text-slate-600">{row.completion}%</td>
                <td className="py-2.5 pr-3 text-slate-600">{row.avgScore}%</td>
                <td className="py-2.5">
                  <Badge label={row.status} tone={row.statusTone} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
