import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { UpcomingDeadline } from "@/lib/data/assessments";

export function UpcomingDeadlinesCard({ title, items }: { title: string; items: UpcomingDeadline[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 font-medium">Date</th>
              <th className="pb-2 pr-3 font-medium">Assessment</th>
              <th className="pb-2 pr-3 font-medium">Course / Program</th>
              <th className="pb-2 font-medium">Assigned To</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map((item) => (
              <tr key={`${item.month}-${item.day}-${item.assessment}`}>
                <td className="whitespace-nowrap py-2.5 pr-3 text-slate-500">
                  <span className="text-xs font-semibold uppercase text-brand-600">{item.month}</span>{" "}
                  <span className="font-medium text-ink-900">{item.day}</span>
                </td>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{item.assessment}</td>
                <td className="py-2.5 pr-3 text-slate-600">{item.course}</td>
                <td className="py-2.5 text-slate-600">{item.assignedTo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
