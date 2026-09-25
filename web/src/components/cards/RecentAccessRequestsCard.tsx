import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Avatar } from "@/components/common/Avatar";
import { Badge } from "@/components/common/Badge";
import { invitationStatusTone, type AccessRequestItem } from "@/lib/data/userOverview";

export function RecentAccessRequestsCard({ items }: { items: AccessRequestItem[] }) {
  return (
    <Card>
      <CardHeader title="Recent Invitations / Access Requests" action={<ViewAllLink label="View All" />} />
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <Avatar name={item.name} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink-900">{item.name}</p>
              <p className="truncate text-xs text-slate-500">{item.email}</p>
            </div>
            <div className="flex flex-none flex-col items-end gap-1.5">
              <Badge label={item.status} tone={invitationStatusTone[item.status]} withDot={false} />
              <span className="text-xs text-slate-400">{item.meta}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
