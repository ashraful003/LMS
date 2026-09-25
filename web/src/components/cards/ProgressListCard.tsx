import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { ProgressBar } from "@/components/common/ProgressBar";
import type { StatusTone } from "@/lib/types";

export interface ProgressListItem {
  label: string;
  percent: number;
  tone?: StatusTone;
}

interface ProgressListCardProps {
  title: string;
  items: ProgressListItem[];
  showViewAll?: boolean;
}

function toneForPercent(percent: number): StatusTone {
  if (percent >= 85) return "success";
  if (percent >= 70) return "info";
  return "warning";
}

export function ProgressListCard({ title, items, showViewAll = true }: ProgressListCardProps) {
  return (
    <Card>
      <CardHeader title={title} action={showViewAll && <ViewAllLink />} />
      <ul className="space-y-3.5">
        {items.map((item) => (
          <li key={item.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="text-slate-600">{item.label}</span>
              <span className="font-semibold text-ink-900">{item.percent}%</span>
            </div>
            <ProgressBar value={item.percent} tone={item.tone ?? toneForPercent(item.percent)} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
