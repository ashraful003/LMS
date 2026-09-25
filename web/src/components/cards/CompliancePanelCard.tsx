import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import type { StatusTone } from "@/lib/types";

export interface ComplianceRow {
  name: string;
  completion: number;
  status: string;
  statusTone: StatusTone;
  dueDate: string;
}

export function CompliancePanelCard({ title, rows }: { title: string; rows: ComplianceRow[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 font-medium">Training Name</th>
              <th className="pb-2 font-medium">Completion</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Due Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.name}>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{row.name}</td>
                <td className="py-2.5 pr-3">
                  <div className="flex items-center gap-2">
                    <span className="w-9 flex-none font-semibold text-ink-900">{row.completion}%</span>
                    <ProgressBar value={row.completion} tone={row.statusTone} className="w-16" />
                  </div>
                </td>
                <td className="py-2.5 pr-3">
                  <Badge label={row.status} tone={row.statusTone} />
                </td>
                <td className="py-2.5 text-slate-500">{row.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
