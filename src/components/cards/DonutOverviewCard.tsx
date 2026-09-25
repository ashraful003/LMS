import type { ReactNode } from "react";
import { Info, TrendingUp } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { DonutChart } from "@/components/charts/DonutChart";
import type { LegendDatum } from "@/lib/types";

interface DonutOverviewCardProps {
  title: string;
  centerLabel: string;
  centerValue: string;
  data: LegendDatum[];
  callout?: {
    text: string;
    trendLabel: string;
  };
  /** Overrides the default "View all" link, e.g. a "···" overflow menu. */
  headerAction?: ReactNode;
  /** Hides raw counts in the legend, showing only percentages. */
  showValues?: boolean;
}

export function DonutOverviewCard({ title, centerLabel, centerValue, data, callout, headerAction, showValues }: DonutOverviewCardProps) {
  return (
    <Card>
      <CardHeader title={title} action={headerAction ?? <ViewAllLink />} />
      <DonutChart data={data} centerLabel={centerLabel} centerValue={centerValue} showValues={showValues} />
      {callout && (
        <div className="mt-4 flex items-center gap-3 rounded-lg bg-brand-50/70 p-3">
          <Info className="h-4 w-4 flex-none text-brand-500" />
          <p className="flex-1 text-xs text-slate-600">{callout.text}</p>
          <span className="flex flex-none items-center gap-1 text-xs font-semibold text-emerald-600">
            <TrendingUp className="h-3.5 w-3.5" />
            {callout.trendLabel}
          </span>
        </div>
      )}
    </Card>
  );
}
