import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { resolvedAlertSeverityTone, type ResolvedAlertRow } from "@/lib/data/notificationsAlerts";

export function RecentlyResolvedAlertsCard({ rows }: { rows: ResolvedAlertRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Recently Resolved Alerts" action={<ViewAllLink label="View All" />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Time</th>
              <th className="py-3 pr-3 font-medium">Title</th>
              <th className="py-3 pr-3 font-medium">Organization</th>
              <th className="py-3 pr-3 font-medium">Severity</th>
              <th className="py-3 font-medium">Resolution</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.time}</td>
                <td className="py-3 pr-3 font-medium text-ink-900">{row.title}</td>
                <td className="py-3 pr-3 text-slate-600">{row.organization}</td>
                <td className="py-3 pr-3">
                  <Badge label={row.severity} tone={resolvedAlertSeverityTone[row.severity]} withDot={false} />
                </td>
                <td className="py-3 whitespace-nowrap text-slate-500">{row.resolution}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
