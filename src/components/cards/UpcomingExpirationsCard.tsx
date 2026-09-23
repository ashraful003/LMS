import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Avatar } from "@/components/common/Avatar";
import { Badge } from "@/components/common/Badge";
import type { StatusTone } from "@/lib/types";
import type { UpcomingExpiration } from "@/lib/data/certificates";

function toneForDaysLeft(days: number): StatusTone {
  if (days <= 30) return "danger";
  if (days <= 60) return "warning";
  return "info";
}

export function UpcomingExpirationsCard({ title, items }: { title: string; items: UpcomingExpiration[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 font-medium">Expiry Date</th>
              <th className="pb-2 pr-3 font-medium">Employee</th>
              <th className="pb-2 pr-3 font-medium">Course / Program</th>
              <th className="pb-2 font-medium">Days Left</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map((item) => (
              <tr key={`${item.month}-${item.day}-${item.employee}`}>
                <td className="whitespace-nowrap py-2.5 pr-3 text-slate-500">
                  <span className="text-xs font-semibold uppercase text-brand-600">{item.month}</span>{" "}
                  <span className="font-medium text-ink-900">{item.day}</span>
                </td>
                <td className="py-2.5 pr-3">
                  <div className="flex items-center gap-2">
                    <Avatar name={item.employee} size="sm" />
                    <span className="font-medium text-ink-900">{item.employee}</span>
                  </div>
                </td>
                <td className="py-2.5 pr-3 text-slate-600">{item.course}</td>
                <td className="py-2.5">
                  <Badge label={`${item.daysLeft} days`} tone={toneForDaysLeft(item.daysLeft)} withDot={false} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
