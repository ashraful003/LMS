import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { DonutChart } from "@/components/charts/DonutChart";
import type { LegendDatum } from "@/lib/types";

interface ComplianceSnapshotCardProps {
  title: string;
  overallLabel: string;
  overallValue: string;
  items: (LegendDatum & { score: number })[];
}

export function ComplianceSnapshotCard({ title, overallLabel, overallValue, items }: ComplianceSnapshotCardProps) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink label="View Details" />} />
      <DonutChart data={items} centerLabel={overallLabel} centerValue={overallValue} showLegend={false} />
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-2 text-sm">
            <span className="flex min-w-0 items-center gap-2 text-slate-600">
              <span className="h-2.5 w-2.5 flex-none rounded-full" style={{ backgroundColor: item.color }} />
              <span className="truncate">{item.label}</span>
            </span>
            <span className="flex-none font-semibold text-ink-900">{item.score}%</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
