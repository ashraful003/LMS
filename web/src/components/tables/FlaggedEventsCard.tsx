import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { severityTone, type FlaggedEvent } from "@/lib/data/audit";

export function FlaggedEventsCard({ items }: { items: FlaggedEvent[] }) {
  return (
    <Card>
      <CardHeader title="Flagged Events" action={<ViewAllLink label="View All" />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[440px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-3 font-medium">Timestamp</th>
              <th className="pb-2 pr-3 font-medium">User</th>
              <th className="pb-2 pr-3 font-medium">Event</th>
              <th className="pb-2 font-medium">Severity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="py-2.5 pr-3 whitespace-nowrap text-slate-500">{item.timestamp}</td>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{item.user}</td>
                <td className="py-2.5 pr-3 text-slate-600">{item.event}</td>
                <td className="py-2.5">
                  <Badge label={item.severity} tone={severityTone[item.severity]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
