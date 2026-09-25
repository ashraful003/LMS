import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { activityEventTone, type ActivityRow } from "@/lib/data/transcodingQueue";

export function RecentQueueActivityCard({ rows }: { rows: ActivityRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Recent Activity" action={<ViewAllLink label="View All" />} className="mb-1" />
        <p className="-mt-3 mb-4 text-sm text-slate-500">Latest transcoding queue events and system activity.</p>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Date &amp; Time</th>
              <th className="py-3 pr-3 font-medium">Event</th>
              <th className="py-3 pr-3 font-medium">Job / File</th>
              <th className="py-3 pr-3 font-medium">Organization</th>
              <th className="py-3 font-medium">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.dateTime}</td>
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-1.5 whitespace-nowrap text-slate-600">
                    <span className={`h-1.5 w-1.5 flex-none rounded-full ${activityEventTone[row.event]}`} />
                    {row.event}
                  </span>
                </td>
                <td className="py-3 pr-3 font-medium text-ink-900">{row.jobFile}</td>
                <td className="py-3 pr-3 text-slate-600">{row.organization}</td>
                <td className="py-3 text-slate-500">{row.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
