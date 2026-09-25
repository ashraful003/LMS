import { Video } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { liveSupportDotTone, type ActiveLiveSupport } from "@/lib/data/supportSessions";

export function ActiveLiveSupportCard({ items }: { items: ActiveLiveSupport[] }) {
  return (
    <Card>
      <CardHeader title="Active Live Support" action={<ViewAllLink label="View All" />} />
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <span className={`h-2 w-2 flex-none rounded-full ${liveSupportDotTone[item.status]}`} />
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Video className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink-900">{item.agentName}</p>
              <p className="truncate text-xs text-slate-500">{item.organization}</p>
            </div>
            <div className="flex flex-none flex-col items-end gap-1.5">
              <span className="text-xs text-slate-400">{item.startedAgo}</span>
              <Button variant={item.actionLabel === "Join" ? "primary" : "secondary"} size="sm">
                {item.actionLabel}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
