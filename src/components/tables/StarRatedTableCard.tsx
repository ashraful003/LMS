import { Star } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";

export interface StarRatedRow {
  rank: number;
  name: string;
  rating: number;
  responses: number;
}

interface StarRatedTableCardProps {
  title: string;
  rows: StarRatedRow[];
  nameLabel: string;
}

export function StarRatedTableCard({ title, rows, nameLabel }: StarRatedTableCardProps) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink label="View All" />} />
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="w-8 pb-2 font-medium">#</th>
            <th className="pb-2 pr-3 font-medium">{nameLabel}</th>
            <th className="pb-2 pr-3 font-medium">Avg Rating</th>
            <th className="pb-2 text-right font-medium">Responses</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => (
            <tr key={row.rank}>
              <td className="py-2.5 text-slate-400">{row.rank}</td>
              <td className="py-2.5 pr-3 font-medium text-ink-900">{row.name}</td>
              <td className="py-2.5 pr-3">
                <span className="flex items-center gap-1 font-medium text-ink-900">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {row.rating.toFixed(1)}
                </span>
              </td>
              <td className="py-2.5 text-right text-slate-600">{row.responses}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
