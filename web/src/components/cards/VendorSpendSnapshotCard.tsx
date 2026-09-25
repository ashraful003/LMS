import { TrendingUp } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Select } from "@/components/common/Select";
import { BarChart } from "@/components/charts/BarChart";

interface VendorSpendSnapshotCardProps {
  totalSpend: string;
  trendLabel: string;
  data: { label: string; value: number }[];
}

export function VendorSpendSnapshotCard({ totalSpend, trendLabel, data }: VendorSpendSnapshotCardProps) {
  return (
    <Card>
      <CardHeader title="Vendor Spend Snapshot" action={<Select options={["Last 12 months", "Last 6 months", "Last 3 months"]} className="w-36" />} />
      <p className="text-3xl font-bold text-ink-900">{totalSpend}</p>
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-sm text-slate-500">Total Spend on External Training</p>
        <span className="flex flex-none items-center gap-1 text-xs font-semibold text-emerald-600">
          <TrendingUp className="h-3.5 w-3.5" />
          {trendLabel}
        </span>
      </div>
      <BarChart data={data} compact />
    </Card>
  );
}
