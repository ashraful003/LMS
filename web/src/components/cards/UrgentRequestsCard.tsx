import { AlertCircle } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { priorityTone, type UrgentRequest } from "@/lib/data/approvals";

export function UrgentRequestsCard({ title, items }: { title: string; items: UrgentRequest[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink label="View All" />} />
      <ul className="space-y-3.5">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-rose-50 text-rose-600">
              <AlertCircle className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink-900">{item.title}</p>
              <p className="truncate text-xs text-slate-500">{item.department}</p>
            </div>
            <div className="flex flex-none flex-col items-end gap-1.5">
              <Badge label={item.priority} tone={priorityTone[item.priority]} withDot={false} />
              <span className="text-xs text-slate-400">{item.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
