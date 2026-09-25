import { MoreHorizontal } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { regionStatusTone, type RegionRow } from "@/lib/data/infrastructureHealth";

export function RegionalInfrastructureCard({ rows }: { rows: RegionRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Regional Infrastructure" className="mb-1" />
        <p className="-mt-3 mb-4 text-sm text-slate-500">Data center regions and their current health status.</p>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Region</th>
              <th className="py-3 pr-3 font-medium">Location</th>
              <th className="py-3 pr-3 font-medium">Uptime</th>
              <th className="py-3 pr-3 font-medium">Status</th>
              <th className="py-3 pr-3 font-medium">Latency</th>
              <th className="w-10 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-2 font-medium text-ink-900">
                    <span className="text-base leading-none">{row.flag}</span>
                    {row.region}
                  </span>
                </td>
                <td className="py-3 pr-3 text-slate-600">{row.location}</td>
                <td className="py-3 pr-3 text-slate-600">{row.uptime}</td>
                <td className="py-3 pr-3">
                  <Badge label={row.status} tone={regionStatusTone[row.status]} />
                </td>
                <td className="py-3 pr-3 text-slate-600">{row.latency}</td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${row.region}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
