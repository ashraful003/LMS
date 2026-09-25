import { Card, ViewAllLink } from "@/components/common/Card";
import { LineChart } from "@/components/charts/LineChart";

interface LineChartCardProps {
  title: string;
  currentValue: string;
  data: { label: string; value: number }[];
}

export function LineChartCard({ title, currentValue, data }: LineChartCardProps) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">{title}</h3>
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">{currentValue}</span>
          <ViewAllLink />
        </div>
      </div>
      <LineChart data={data} />
    </Card>
  );
}
