import { Users, CheckCircle2, Clock, Circle } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { DonutChart } from "@/components/charts/DonutChart";
import type { LegendDatum } from "@/lib/types";

const rowIcons = [CheckCircle2, Clock, Circle];
const rowIconStyles = ["text-emerald-500", "text-blue-500", "text-rose-500"];

interface OnboardingProgressCardProps {
  newThisMonth: number;
  newThisMonthTrend?: string;
  data: LegendDatum[];
  completionPercent: number;
}

export function OnboardingProgressCard({
  newThisMonth,
  newThisMonthTrend,
  data,
  completionPercent,
}: OnboardingProgressCardProps) {
  return (
    <Card>
      <CardHeader title="Onboarding Progress" action={<ViewAllLink />} />
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <Users className="h-4 w-4" />
            </span>
            <div>
              <p className="text-lg font-bold leading-tight text-ink-900">{newThisMonth}</p>
              <p className="text-xs text-slate-500">New employees this month</p>
            </div>
          </div>
          <ul className="space-y-2.5">
            {data.map((item, idx) => {
              const Icon = rowIcons[idx % rowIcons.length];
              return (
                <li key={item.id} className="flex items-center gap-2.5 text-sm">
                  <Icon className={`h-4 w-4 flex-none ${rowIconStyles[idx % rowIconStyles.length]}`} />
                  <span className="font-semibold text-ink-900">{item.value}</span>
                  <span className="text-slate-500">{item.label}</span>
                </li>
              );
            })}
          </ul>
          {newThisMonthTrend && <p className="text-xs font-medium text-emerald-600">{newThisMonthTrend}</p>}
        </div>
        <DonutChart
          data={data}
          centerLabel="Onboarding Completed"
          centerValue={`${completionPercent}%`}
          size={140}
          strokeWidth={16}
          showLegend={false}
        />
      </div>
    </Card>
  );
}
