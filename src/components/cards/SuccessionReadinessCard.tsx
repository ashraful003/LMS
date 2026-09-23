import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import { readinessStatusTone, type SuccessionRole } from "@/lib/data/careerDevelopment";

export function SuccessionReadinessCard({ title, rows }: { title: string; rows: SuccessionRole[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title={title} action={<ViewAllLink label="View All" />} />
        <p className="-mt-3 mb-4 text-sm text-slate-500">Key roles and current succession readiness.</p>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-3 font-medium">Role</th>
              <th className="pb-2 pr-3 font-medium">Department</th>
              <th className="pb-2 pr-3 font-medium">Readiness</th>
              <th className="pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.role}>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{row.role}</td>
                <td className="py-2.5 pr-3 text-slate-600">{row.department}</td>
                <td className="py-2.5 pr-3">
                  <div className="flex items-center gap-2">
                    <ProgressBar value={row.readiness} tone={readinessStatusTone[row.status]} className="w-20" />
                    <span className="font-medium text-ink-900">{row.readiness}%</span>
                  </div>
                </td>
                <td className="py-2.5">
                  <Badge label={row.status} tone={readinessStatusTone[row.status]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
