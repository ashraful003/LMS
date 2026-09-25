import { MoreHorizontal } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Avatar } from "@/components/common/Avatar";
import type { PlatformConfigActivityRow } from "@/lib/data/platformSettings";

export function PlatformConfigActivityCard({ rows }: { rows: PlatformConfigActivityRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Recent Configuration Activity" action={<ViewAllLink label="View All" />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Time</th>
              <th className="py-3 pr-3 font-medium">User</th>
              <th className="py-3 pr-3 font-medium">Action</th>
              <th className="py-3 pr-3 font-medium">Details</th>
              <th className="w-10 py-3 font-medium">Actions</th>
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
                <td className="py-3 pr-3 whitespace-nowrap text-slate-600">{row.action}</td>
                <td className="py-3 pr-3 text-slate-600">{row.details}</td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${row.id}`}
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
