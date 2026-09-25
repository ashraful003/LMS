import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { scheduleStatusTone, type ScheduledReport } from "@/lib/data/audit";

export function ScheduledReportsCard({ items }: { items: ScheduledReport[] }) {
  return (
    <Card>
      <CardHeader title="Scheduled Reports" action={<ViewAllLink label="View All" />} />
      <p className="-mt-3 mb-4 text-sm text-slate-500">Automate and manage your recurring exports and reports.</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-3 font-medium">Report Name</th>
              <th className="pb-2 pr-3 font-medium">Frequency</th>
              <th className="pb-2 pr-3 font-medium">Next Run</th>
              <th className="pb-2 pr-3 font-medium">Format</th>
              <th className="pb-2 pr-3 font-medium">Recipient Group</th>
              <th className="pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{item.reportName}</td>
                <td className="py-2.5 pr-3 text-slate-600">{item.frequency}</td>
                <td className="py-2.5 pr-3 whitespace-nowrap text-slate-500">{item.nextRun}</td>
                <td className="py-2.5 pr-3 text-slate-600">{item.format}</td>
                <td className="py-2.5 pr-3 text-slate-600">{item.recipientGroup}</td>
                <td className="py-2.5">
                  <Badge label={item.status} tone={scheduleStatusTone[item.status]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
