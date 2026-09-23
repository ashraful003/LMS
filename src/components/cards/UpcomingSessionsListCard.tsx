import { Clock } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import type { UpcomingTrainerSession } from "@/lib/data/trainers";

export function UpcomingSessionsListCard({ title, items }: { title: string; items: UpcomingTrainerSession[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      <ul className="space-y-3">
        {items.map((session) => (
          <li key={`${session.day}-${session.title}`} className="flex items-start gap-3 rounded-lg border border-slate-100 p-3">
            <div className="flex h-12 w-12 flex-none flex-col items-center justify-center rounded-lg bg-brand-50 text-brand-700">
              <span className="text-[10px] font-semibold uppercase leading-none">{session.month}</span>
              <span className="text-lg font-bold leading-tight">{session.day}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink-900">{session.title}</p>
              <p className="truncate text-xs text-slate-500">By {session.trainer}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                {session.time}
              </p>
            </div>
            <Badge
              label={session.format}
              tone={session.format === "Virtual" ? "info" : "success"}
              withDot={false}
              className="flex-none"
            />
          </li>
        ))}
      </ul>
    </Card>
  );
}
