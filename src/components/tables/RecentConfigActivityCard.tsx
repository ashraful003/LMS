import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import type { ConfigActivity } from "@/lib/data/settings";

export function RecentConfigActivityCard({ title, rows }: { title: string; rows: ConfigActivity[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink label="View All" />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-3 font-medium">Date &amp; Time</th>
              <th className="pb-2 pr-3 font-medium">Action</th>
              <th className="pb-2 pr-3 font-medium">Changed By</th>
              <th className="pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={`${row.dateTime}-${row.action}`}>
                <td className="whitespace-nowrap py-2.5 pr-3 text-slate-500">{row.dateTime}</td>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{row.action}</td>
                <td className="py-2.5 pr-3 text-slate-600">{row.changedBy}</td>
                <td className="py-2.5">
                  <Badge label={row.status} tone={row.status === "Success" ? "success" : "info"} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
