import { Video, MapPin, ChevronRight } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { ScheduleItem } from "@/lib/data/calendar";

export function TodaysScheduleCard({ title, items }: { title: string; items: ScheduleItem[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink label="View All" />} />
      <ul className="space-y-1">
        {items.map((item) => {
          const Icon = item.format === "Virtual" ? Video : MapPin;
          return (
            <li key={item.time}>
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-slate-50"
              >
                <span className="w-16 flex-none text-xs font-medium text-slate-500">{item.time}</span>
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink-900">{item.title}</span>
                  <span className="block truncate text-xs text-slate-500">
                    {item.meta} &middot; {item.format}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 flex-none text-slate-300" />
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
