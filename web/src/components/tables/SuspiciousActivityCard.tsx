import { AlertTriangle } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { SuspiciousActivityRow } from "@/lib/data/platformAuditLogs";

export function SuspiciousActivityCard({ rows }: { rows: SuspiciousActivityRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Suspicious Activity" action={<ViewAllLink />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Time</th>
              <th className="py-3 pr-3 font-medium">Event</th>
              <th className="py-3 font-medium">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.time}</td>
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-1.5 whitespace-nowrap font-medium text-ink-900">
                    <AlertTriangle className="h-3.5 w-3.5 flex-none text-rose-500" />
                    {row.event}
                  </span>
                </td>
                <td className="py-3">
                  <p className="whitespace-nowrap text-slate-700">{row.detailsTitle}</p>
                  {row.detailsSubtitle && <p className="text-xs text-slate-400">{row.detailsSubtitle}</p>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
