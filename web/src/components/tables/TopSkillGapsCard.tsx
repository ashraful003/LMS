import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import type { SkillGap } from "@/lib/data/skills";

export function TopSkillGapsCard({ title, rows }: { title: string; rows: SkillGap[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="w-8 pb-2 font-medium">#</th>
            <th className="pb-2 pr-3 font-medium">Skill</th>
            <th className="pb-2 pr-3 font-medium">Department</th>
            <th className="pb-2 pr-3 font-medium">Affected</th>
            <th className="pb-2 font-medium">Urgency</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => (
            <tr key={row.rank}>
              <td className="py-2.5 text-slate-400">{row.rank}</td>
              <td className="py-2.5 pr-3 font-medium text-ink-900">{row.skill}</td>
              <td className="py-2.5 pr-3 text-slate-600">{row.department}</td>
              <td className="py-2.5 pr-3 text-slate-600">{row.affected}</td>
              <td className="py-2.5">
                <Badge label={row.urgency} tone={row.urgency === "High" ? "danger" : "warning"} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
