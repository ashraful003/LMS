import { Users2, BookOpen, TrendingUp } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Select } from "@/components/common/Select";
import { BarChart } from "@/components/charts/BarChart";

interface UsageAnalyticsCardProps {
  learnerGrowthLabels: string[];
  learnerGrowthValues: number[];
  learnerGrowthTotal: number;
  learnerGrowthTrend: string;
  courseActivityValues: number[];
  courseActivityTotal: number;
  courseActivityTrend: string;
}

export function UsageAnalyticsCard({
  learnerGrowthLabels,
  learnerGrowthValues,
  learnerGrowthTotal,
  learnerGrowthTrend,
  courseActivityValues,
  courseActivityTotal,
  courseActivityTrend,
}: UsageAnalyticsCardProps) {
  const learnerData = learnerGrowthLabels.map((label, i) => ({ label, value: learnerGrowthValues[i] }));
  const courseData = learnerGrowthLabels.map((label, i) => ({ label, value: courseActivityValues[i] }));

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">Usage Analytics</h3>
        <Select options={["Last 6 months", "Last 3 months", "Last 12 months"]} className="w-36" />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Users2 className="h-4 w-4 text-brand-500" />
            <span className="text-sm text-slate-500">Learner Growth</span>
          </div>
          <div className="mb-1 flex items-center gap-2">
            <span className="text-2xl font-bold text-ink-900">{learnerGrowthTotal.toLocaleString()}</span>
            <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
              <TrendingUp className="h-3.5 w-3.5" />
              {learnerGrowthTrend}
            </span>
          </div>
          <BarChart data={learnerData} color="#3b82f6" />
        </div>
        <div>
          <div className="mb-2 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-brand-500" />
            <span className="text-sm text-slate-500">Course Activity</span>
          </div>
          <div className="mb-1 flex items-center gap-2">
            <span className="text-2xl font-bold text-ink-900">{courseActivityTotal.toLocaleString()}</span>
            <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
              <TrendingUp className="h-3.5 w-3.5" />
              {courseActivityTrend}
            </span>
          </div>
          <BarChart data={courseData} color="#3b82f6" />
        </div>
      </div>
    </Card>
  );
}
