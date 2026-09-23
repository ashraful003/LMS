import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";

export interface SessionRow {
  date: string;
  time: string;
  title: string;
  trainer: string;
  enrolled: string;
}

export function SessionsTableCard({ title, rows }: { title: string; rows: SessionRow[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 font-medium">Date &amp; Time</th>
              <th className="pb-2 font-medium">Session Title</th>
              <th className="pb-2 font-medium">Trainer</th>
              <th className="pb-2 font-medium">Enrolled</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.title}>
                <td className="whitespace-nowrap py-2.5 pr-3 text-slate-600">
                  {row.date}
                  <span className="block text-xs text-slate-400">{row.time}</span>
                </td>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{row.title}</td>
                <td className="py-2.5 pr-3 text-slate-600">{row.trainer}</td>
                <td className="py-2.5 text-slate-600">{row.enrolled}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
