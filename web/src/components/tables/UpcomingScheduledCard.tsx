import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { CalendarDays } from "lucide-react";

export interface ScheduledItem {
  date: string;
  title: string;
  audience: string;
}

export function UpcomingScheduledCard({ title, items }: { title: string; items: ScheduledItem[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="pb-2 pr-3 font-medium">Date</th>
            <th className="pb-2 pr-3 font-medium">Announcement Title</th>
            <th className="pb-2 font-medium">Audience</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {items.map((item) => (
            <tr key={`${item.date}-${item.title}`}>
              <td className="whitespace-nowrap py-2.5 pr-3">
                <span className="flex items-center gap-1.5 text-slate-500">
                  <CalendarDays className="h-3.5 w-3.5 flex-none text-brand-500" />
                  {item.date}
                </span>
              </td>
              <td className="py-2.5 pr-3 font-medium text-ink-900">{item.title}</td>
              <td className="py-2.5 text-slate-600">{item.audience}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
