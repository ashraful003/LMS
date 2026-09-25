import { Card } from "@/components/common/Card";
import { Select } from "@/components/common/Select";
import { ProgressBar } from "@/components/common/ProgressBar";
import type { DeliveryChannelRow } from "@/lib/data/notificationsAlerts";

export function DeliveryChannelsPerformanceCard({ rows }: { rows: DeliveryChannelRow[] }) {
  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">Delivery Channels Performance</h3>
        <Select options={["Last 7 days", "Last 30 days", "Last 90 days"]} className="w-36" />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2.5 pr-3 font-medium">Channel</th>
              <th className="pb-2.5 pr-3 font-medium">Sent</th>
              <th className="pb-2.5 pr-3 font-medium">Delivered</th>
              <th className="pb-2.5 font-medium">Success Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => {
              const Icon = row.icon;
              return (
                <tr key={row.id}>
                  <td className="py-3 pr-3">
                    <span className="flex items-center gap-2 font-medium text-ink-900">
                      <Icon className="h-4 w-4 flex-none text-slate-400" />
                      {row.label}
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-slate-600">{row.sent.toLocaleString()}</td>
                  <td className="py-3 pr-3 text-slate-600">{row.delivered.toLocaleString()}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <ProgressBar value={row.successRate} tone="success" className="w-24 flex-none" />
                      <span className="flex-none text-xs font-medium text-slate-500">{row.successRate}%</span>
                    </div>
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
