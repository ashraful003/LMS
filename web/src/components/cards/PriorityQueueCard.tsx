import { AlertTriangle } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { sessionPriorityTone, type PriorityQueueItem } from "@/lib/data/supportSessions";

export function PriorityQueueCard({ items }: { items: PriorityQueueItem[] }) {
  return (
    <Card>
      <CardHeader title="Priority Queue" action={<ViewAllLink label="View All" />} />
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-rose-50 text-rose-500">
              <AlertTriangle className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink-900">{item.title}</p>
              <p className="truncate text-xs text-slate-500">
                {item.organization} &middot; {item.meta}
              </p>
            </div>
            <Badge label={item.priority} tone={sessionPriorityTone[item.priority]} withDot={false} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
