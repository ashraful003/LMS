import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";

export interface RankedTableRow {
  rank: number;
  label: string;
  value: string;
}

interface RankedTableCardProps {
  title: string;
  rows: RankedTableRow[];
  rowLabel?: string;
  valueLabel?: string;
}

/** Plain numbered table (no progress bars) for simple ranked lists like top-performing items. */
export function RankedTableCard({ title, rows, rowLabel = "Title", valueLabel = "Value" }: RankedTableCardProps) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="w-8 pb-2 font-medium">#</th>
            <th className="pb-2 pr-3 font-medium">{rowLabel}</th>
            <th className="pb-2 text-right font-medium">{valueLabel}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => (
            <tr key={row.rank}>
              <td className="py-2.5 text-slate-400">{row.rank}</td>
              <td className="py-2.5 pr-3 font-medium text-ink-900">{row.label}</td>
              <td className="py-2.5 text-right font-semibold text-ink-900">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
