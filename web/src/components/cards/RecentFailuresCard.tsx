import { PlayCircle } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { RecentFailure } from "@/lib/data/transcodingQueue";

export function RecentFailuresCard({ items }: { items: RecentFailure[] }) {
  return (
    <Card>
      <CardHeader title="Recent Failures" action={<ViewAllLink label="View All" />} />
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-rose-50 text-rose-500">
              <PlayCircle className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink-900">{item.fileName}</p>
              <p className="truncate text-xs text-slate-500">{item.organization}</p>
            </div>
            <div className="flex flex-none flex-col items-end gap-1">
              <span className="text-xs font-medium text-rose-600">{item.reason}</span>
              <span className="text-xs text-slate-400">{item.meta}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
