import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { UpcomingTrainingDeadline } from "@/lib/data/compliance";

export function UpcomingTrainingDeadlinesCard({ title, items }: { title: string; items: UpcomingTrainingDeadline[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink label="View All" />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 font-medium">Date</th>
              <th className="pb-2 pr-3 font-medium">Training</th>
              <th className="pb-2 pr-3 font-medium">Audience</th>
              <th className="pb-2 font-medium">Learners</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map((item) => (
              <tr key={`${item.month}-${item.day}-${item.training}`}>
                <td className="whitespace-nowrap py-2.5 pr-3 text-slate-500">
                  <span className="text-xs font-semibold uppercase text-brand-600">{item.month}</span>{" "}
                  <span className="font-medium text-ink-900">{item.day}</span>
                </td>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{item.training}</td>
                <td className="py-2.5 pr-3 text-slate-600">{item.audience}</td>
                <td className="py-2.5 text-slate-600">{item.learners}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
