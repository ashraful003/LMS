import { Activity, MoreHorizontal } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { serviceStatusTone, type ServiceStatusRow } from "@/lib/data/infrastructureHealth";

export function ServiceStatusCard({ rows }: { rows: ServiceStatusRow[] }) {
  return (
    <Card noPadding>
      <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-4">
        <div>
          <h3 className="flex items-center gap-2 text-base font-semibold text-ink-900">
            <Activity className="h-4 w-4 text-brand-500" />
            Service Status
          </h3>
          <p className="text-sm text-slate-500">Core platform services and their current status across all regions.</p>
        </div>
        <button type="button" className="flex flex-none items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
          View Details
          <span aria-hidden>&rarr;</span>
        </button>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Service</th>
              <th className="py-3 pr-3 font-medium">Status</th>
              <th className="py-3 pr-3 font-medium">Response Time</th>
              <th className="py-3 pr-3 font-medium">Region</th>
              <th className="py-3 pr-3 font-medium">Last Checked</th>
              <th className="w-10 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => {
              const Icon = row.icon;
              return (
                <tr key={row.id} className="hover:bg-slate-50/60">
                  <td className="py-3 pr-3">
                    <span className="flex items-center gap-2 font-medium text-ink-900">
                      <Icon className="h-3.5 w-3.5 flex-none text-slate-400" />
                      {row.name}
                    </span>
                  </td>
                  <td className="py-3 pr-3">
                    <Badge label={row.status} tone={serviceStatusTone[row.status]} />
                  </td>
                  <td className="py-3 pr-3 text-slate-600">{row.responseTime}</td>
                  <td className="py-3 pr-3 text-slate-600">{row.region}</td>
                  <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.lastChecked}</td>
                  <td className="py-3">
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                      aria-label={`Actions for ${row.name}`}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
