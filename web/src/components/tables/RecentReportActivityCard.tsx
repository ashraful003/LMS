import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { reportActivityStatusTone, type ReportActivityRow } from "@/lib/data/globalReports";

export function RecentReportActivityCard({ rows }: { rows: ReportActivityRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Recent Report Activity" action={<ViewAllLink label="View All" />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Date &amp; Time</th>
              <th className="py-3 pr-3 font-medium">Report Name</th>
              <th className="py-3 pr-3 font-medium">Type</th>
              <th className="py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="py-2.5 pr-3 whitespace-nowrap text-slate-500">{row.dateTime}</td>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{row.reportName}</td>
                <td className="py-2.5 pr-3 text-slate-600">{row.type}</td>
                <td className="py-2.5">
                  <Badge label={row.status} tone={reportActivityStatusTone[row.status]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
