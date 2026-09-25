import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { maintenanceImpactTone, type MaintenanceRow } from "@/lib/data/infrastructureHealth";

export function ScheduledMaintenanceCard({ rows }: { rows: MaintenanceRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Scheduled Maintenance" action={<ViewAllLink label="View All" />} className="mb-1" />
        <p className="-mt-3 mb-4 text-sm text-slate-500">Upcoming maintenance windows.</p>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Date &amp; Time</th>
              <th className="py-3 pr-3 font-medium">Service</th>
              <th className="py-3 pr-3 font-medium">Description</th>
              <th className="py-3 font-medium">Impact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="whitespace-pre-line py-3 pr-3 text-slate-500">{row.dateTime}</td>
                <td className="py-3 pr-3 font-medium text-ink-900">{row.service}</td>
                <td className="py-3 pr-3 text-slate-600">{row.description}</td>
                <td className="py-3">
                  <Badge label={row.impact} tone={maintenanceImpactTone[row.impact]} withDot={false} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
