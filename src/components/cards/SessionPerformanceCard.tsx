import { Card } from "@/components/common/Card";
import { Select } from "@/components/common/Select";
import { LineChart } from "@/components/charts/LineChart";

interface SessionPerformanceCardProps {
  data: { label: string; value: number }[];
}

export function SessionPerformanceCard({ data }: SessionPerformanceCardProps) {
  return (
    <Card>
      <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">Session Performance</h3>
        <Select options={["Response Time", "Resolution Time", "Wait Time"]} className="w-40" />
      </div>
      <p className="mb-3 text-sm text-slate-500">Average response time (minutes) - Last 7 days</p>
      <LineChart data={data} max={30} formatValue={(v) => `${v}`} />
    </Card>
  );
}
