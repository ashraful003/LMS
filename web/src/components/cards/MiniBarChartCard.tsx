import { ArrowUp } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { MiniBarChart } from "@/components/charts/MiniBarChart";

interface MiniBarChartCardProps {
  title: string;
  value: string;
  trendLabel: string;
  data: { label: string; value: number }[];
}

export function MiniBarChartCard({ title, value, trendLabel, data }: MiniBarChartCardProps) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      <p className="mb-1 text-2xl font-bold text-ink-900">{value}</p>
      <p className="mb-4 flex items-center gap-1 text-xs font-medium text-emerald-600">
        <ArrowUp className="h-3 w-3" />
        {trendLabel}
      </p>
      <MiniBarChart data={data} />
    </Card>
  );
}
