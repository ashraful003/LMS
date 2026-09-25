import { Star } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Avatar } from "@/components/common/Avatar";
import { ProgressBar } from "@/components/common/ProgressBar";
import type { TopTrainer } from "@/lib/data/trainers";

export function TopPerformersCard({ title, items }: { title: string; items: TopTrainer[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      <ul className="space-y-3.5">
        {items.map((item) => (
          <li key={item.name} className="flex items-center gap-3">
            <Avatar name={item.name} size="sm" />
            <span className="w-32 flex-none truncate text-sm text-slate-700 sm:w-36">{item.name}</span>
            <span className="flex flex-none items-center gap-1 text-sm font-medium text-ink-900">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {item.rating.toFixed(1)}
            </span>
            <ProgressBar value={item.percent} tone="info" className="flex-1" />
            <span className="w-10 flex-none text-right text-sm font-semibold text-ink-900">{item.percent}%</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
