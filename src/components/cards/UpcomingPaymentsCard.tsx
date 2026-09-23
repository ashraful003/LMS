import { CreditCard } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { UpcomingPayment } from "@/lib/data/budget";

function dueTone(days: number) {
  if (days <= 7) return "bg-rose-50 text-rose-600";
  if (days <= 14) return "bg-amber-50 text-amber-600";
  return "bg-slate-100 text-slate-500";
}

export function UpcomingPaymentsCard({ items }: { items: UpcomingPayment[] }) {
  return (
    <Card>
      <CardHeader title="Upcoming Payments & Renewals" action={<ViewAllLink />} />
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <CreditCard className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink-900">{item.name}</p>
              <p className="truncate text-xs text-slate-500">{item.category}</p>
            </div>
            <div className="flex flex-none flex-col items-end gap-1.5">
              <span className="text-sm font-semibold text-ink-900">{item.amount}</span>
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${dueTone(item.dueInDays)}`}>
                In {item.dueInDays} days
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
