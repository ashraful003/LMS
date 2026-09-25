import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { scheduledReportStatusTone, type ScheduledReportRow } from "@/lib/data/globalReports";

export function GlobalScheduledReportsCard({ rows }: { rows: ScheduledReportRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Scheduled Reports" action={<ViewAllLink label="View All" />} className="mb-1" />
        <p className="-mt-3 mb-4 text-sm text-slate-500">Automated reports and deliveries.</p>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Report Name</th>
              <th className="py-3 pr-3 font-medium">Frequency</th>
              <th className="py-3 pr-3 font-medium">Recipients</th>
              <th className="py-3 pr-3 font-medium">Next Run</th>
              <th className="py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => {
              const tone = scheduledReportStatusTone[row.status];
              const dotClass = tone === "success" ? "bg-emerald-500 text-emerald-600" : "bg-blue-500 text-blue-600";
              const [dotColor, textColor] = dotClass.split(" ");
              return (
                <tr key={row.id} className="hover:bg-slate-50/60">
                  <td className="py-2.5 pr-3 font-medium text-ink-900">{row.name}</td>
                  <td className="py-2.5 pr-3 text-slate-600">{row.frequency}</td>
                  <td className="py-2.5 pr-3 text-slate-600">{row.recipients}</td>
                  <td className="py-2.5 pr-3 whitespace-nowrap text-slate-500">{row.nextRun}</td>
                  <td className="py-2.5">
                    <span className={`flex items-center gap-1.5 whitespace-nowrap ${textColor}`}>
                      <span className={`h-1.5 w-1.5 flex-none rounded-full ${dotColor}`} />
                      {row.status}
                    </span>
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
