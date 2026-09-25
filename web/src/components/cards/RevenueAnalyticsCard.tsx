import { Download, Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { DonutChart } from "@/components/charts/DonutChart";
import { MonthlyRevenueTrendChart } from "@/components/charts/MonthlyRevenueTrendChart";
import { CollectionsOutstandingChart } from "@/components/charts/CollectionsOutstandingChart";
import type { LegendDatum } from "@/lib/types";
import type { CollectionsMonthRow } from "@/lib/data/platformBilling";

interface RevenueAnalyticsCardProps {
  revenueLabels: string[];
  revenueValues: number[];
  revenueTrendLabel: string;
  revenueByPlan: LegendDatum[];
  planTotal: string;
  collected: number;
  collectedPercent: number;
  outstanding: number;
  outstandingPercent: number;
  collectionsByMonth: CollectionsMonthRow[];
}

export function RevenueAnalyticsCard({
  revenueLabels,
  revenueValues,
  revenueTrendLabel,
  revenueByPlan,
  planTotal,
  collected,
  collectedPercent,
  outstanding,
  outstandingPercent,
  collectionsByMonth,
}: RevenueAnalyticsCardProps) {
  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Revenue Analytics"
          className="mb-0"
          action={
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm">
                Nov 1, 2024 – Nov 16, 2024
              </Button>
              <Select options={["All Plans", "Enterprise", "Professional", "Team", "Starter", "Custom"]} className="w-36" />
              <Select
                options={["All Organizations", "Acme Corp", "GlobalTech", "InnovateSoft", "BrightLearn", "NextStep Ltd.", "CareWell Health"]}
                className="w-40"
              />
              <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
                Export
              </Button>
              <Button size="sm" icon={<Plus className="h-4 w-4" />}>
                Create Invoice
              </Button>
            </div>
          }
        />
      </div>
      <div className="grid grid-cols-1 gap-4 px-5 pb-5 sm:px-6 xl:grid-cols-3">
        <MonthlyRevenueTrendChart labels={revenueLabels} values={revenueValues} trendLabel={revenueTrendLabel} />

        <div className="rounded-lg border border-slate-100 p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-ink-900">Revenue by Plan</h4>
            <Select options={["Last 6 months", "Last 12 months", "Last 30 days"]} className="w-32" />
          </div>
          <DonutChart data={revenueByPlan} centerLabel="Total" centerValue={planTotal} showValues={false} size={140} strokeWidth={18} />
        </div>

        <CollectionsOutstandingChart
          collected={collected}
          collectedPercent={collectedPercent}
          outstanding={outstanding}
          outstandingPercent={outstandingPercent}
          months={collectionsByMonth}
        />
      </div>
    </Card>
  );
}
