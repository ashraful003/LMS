import { ChevronRight } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { PendingCategory } from "@/lib/data/approvals";

export function PendingByCategoryCard({ title, items }: { title: string; items: PendingCategory[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink label="View All" />} />
      <ul className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-slate-50"
              >
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm text-slate-700">{item.label}</span>
                <span className="flex-none text-sm font-semibold text-ink-900">{item.count}</span>
                <ChevronRight className="h-4 w-4 flex-none text-slate-300" />
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
