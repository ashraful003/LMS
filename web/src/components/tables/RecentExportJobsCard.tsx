import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { exportStatusTone, type ExportJob } from "@/lib/data/audit";

export function RecentExportJobsCard({ items }: { items: ExportJob[] }) {
  return (
    <Card>
      <CardHeader title="Recent Export Jobs" action={<ViewAllLink label="View All" />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[440px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-3 font-medium">File Name</th>
              <th className="pb-2 pr-3 font-medium">Format</th>
              <th className="pb-2 pr-3 font-medium">Initiated By</th>
              <th className="pb-2 pr-3 font-medium">Status</th>
              <th className="pb-2 font-medium">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{item.fileName}</td>
                <td className="py-2.5 pr-3 text-slate-600">{item.format}</td>
                <td className="py-2.5 pr-3 text-slate-600">{item.initiatedBy}</td>
                <td className="py-2.5 pr-3">
                  <Badge label={item.status} tone={exportStatusTone[item.status]} />
                </td>
                <td className="py-2.5 whitespace-nowrap text-slate-500">{item.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
