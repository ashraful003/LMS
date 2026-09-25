import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { eventFormatTone, type UpcomingEvent } from "@/lib/data/calendar";

export function UpcomingEventsTableCard({ title, rows }: { title: string; rows: UpcomingEvent[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink label="View All" />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-3 font-medium">Event Title</th>
              <th className="pb-2 pr-3 font-medium">Trainer</th>
              <th className="pb-2 pr-3 font-medium">Date &amp; Time</th>
              <th className="pb-2 pr-3 font-medium">Format</th>
              <th className="pb-2 font-medium">Enrolled</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{row.title}</td>
                <td className="py-2.5 pr-3 text-slate-600">{row.trainer}</td>
                <td className="py-2.5 pr-3 whitespace-nowrap text-slate-500">{row.dateTime}</td>
                <td className="py-2.5 pr-3">
                  <Badge label={row.format} tone={eventFormatTone[row.format]} withDot={false} />
                </td>
                <td className="py-2.5 text-slate-600">{row.enrolled}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
