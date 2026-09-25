import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { incidentSeverityTone, incidentStatusTone, type IncidentRow } from "@/lib/data/infrastructureHealth";

export function ActiveIncidentsCard({ rows }: { rows: IncidentRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Active Incidents / Alerts" action={<ViewAllLink label="View All" />} className="mb-1" />
        <p className="-mt-3 mb-4 text-sm text-slate-500">Current incidents and high-priority alerts.</p>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Severity</th>
              <th className="py-3 pr-3 font-medium">Service</th>
              <th className="py-3 pr-3 font-medium">Description</th>
              <th className="py-3 pr-3 font-medium">Started</th>
              <th className="py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3">
                  <Badge label={row.severity} tone={incidentSeverityTone[row.severity]} />
                </td>
                <td className="py-3 pr-3 font-medium text-ink-900">{row.service}</td>
                <td className="py-3 pr-3 text-slate-600">{row.description}</td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.started}</td>
                <td className="py-3">
                  <Badge label={row.status} tone={incidentStatusTone[row.status]} withDot={false} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
