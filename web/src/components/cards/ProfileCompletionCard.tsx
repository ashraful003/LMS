import { Check, Circle, ArrowRight } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { DonutChart } from "@/components/charts/DonutChart";
import { cn } from "@/lib/utils";
import type { ProfileChecklistItem } from "@/lib/data/organization";

interface ProfileCompletionCardProps {
  percent: number;
  checklist: ProfileChecklistItem[];
}

export function ProfileCompletionCard({ percent, checklist }: ProfileCompletionCardProps) {
  return (
    <Card>
      <h3 className="mb-4 text-base font-semibold text-ink-900">Profile Completion</h3>
      <div className="flex items-center gap-4">
        <DonutChart
          data={[{ id: "complete", label: "Complete", value: percent, percent, color: "#22c55e" }]}
          centerLabel=""
          centerValue={`${percent}%`}
          size={110}
          strokeWidth={12}
          showLegend={false}
        />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-ink-900">Organization Profile</p>
          <p className="mt-1 text-xs leading-snug text-slate-500">Great progress! Complete a few more details to maximize your experience.</p>
        </div>
      </div>
      <ul className="mt-5 space-y-2.5">
        {checklist.map((item) => (
          <li key={item.label} className="flex items-center gap-2.5 text-sm">
            <span
              className={cn(
                "flex h-4 w-4 flex-none items-center justify-center rounded-full",
                item.done ? "bg-emerald-500 text-white" : "border border-slate-300 text-transparent",
              )}
            >
              {item.done ? <Check className="h-3 w-3" /> : <Circle className="h-2 w-2" />}
            </span>
            <span className={item.done ? "text-slate-700" : "text-slate-400"}>{item.label}</span>
          </li>
        ))}
      </ul>
      <Button className="mt-5 w-full justify-center">
        Complete Profile
        <ArrowRight className="h-4 w-4" />
      </Button>
    </Card>
  );
}
