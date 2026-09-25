import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Avatar } from "@/components/common/Avatar";
import type { RecentlyActiveUser } from "@/lib/data/userOverview";

export function RecentlyActiveUsersCard({ users }: { users: RecentlyActiveUser[] }) {
  return (
    <Card>
      <CardHeader title="Recently Active Users" action={<ViewAllLink label="View All" />} />
      <ul className="space-y-4">
        {users.map((user) => (
          <li key={user.id} className="flex items-center gap-3">
            <Avatar name={user.name} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink-900">{user.name}</p>
              <p className="truncate text-xs text-slate-500">{user.organization}</p>
            </div>
            <div className="flex flex-none items-center gap-1.5 text-xs text-slate-400">
              <span className="h-1.5 w-1.5 flex-none rounded-full bg-emerald-500" />
              {user.meta}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
