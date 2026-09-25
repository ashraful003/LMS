import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Avatar } from "@/components/common/Avatar";
import { Badge } from "@/components/common/Badge";
import { auditEntryStatusTone, type RecentLoginActivityRow } from "@/lib/data/platformAuditLogs";

export function RecentLoginActivityCard({ rows }: { rows: RecentLoginActivityRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Recent Login Activity" action={<ViewAllLink />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Time</th>
              <th className="py-3 pr-3 font-medium">User</th>
              <th className="py-3 pr-3 font-medium">Organization</th>
              <th className="py-3 pr-3 font-medium">IP Address</th>
              <th className="py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.time}</td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={row.user} size="sm" />
                    <span className="font-medium text-ink-900">{row.user}</span>
                  </div>
                </td>
                <td className="py-3 pr-3 text-slate-600">{row.organization}</td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.ipAddress}</td>
                <td className="py-3">
                  <Badge label={row.status} tone={auditEntryStatusTone[row.status]} withDot={false} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
