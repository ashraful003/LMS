import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { OrgLogo } from "@/components/common/OrgLogo";
import { ProgressBar } from "@/components/common/ProgressBar";
import type { TopOrgSeatAllocation } from "@/lib/data/platformAdmin";

export function TopOrgSeatAllocationCard({ items }: { items: TopOrgSeatAllocation[] }) {
  return (
    <Card>
      <CardHeader title="Seat Allocation (Top Organizations)" action={<ViewAllLink />} />
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id}>
            <div className="mb-1.5 flex items-center gap-3">
              <OrgLogo code={item.code} name={item.name} size="sm" />
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink-900">{item.name}</span>
              <span className="flex-none text-sm text-slate-500">
                {item.assigned.toLocaleString()} / {item.total.toLocaleString()}
              </span>
              <span className="w-10 flex-none text-right text-sm font-semibold text-ink-900">{item.percent}%</span>
            </div>
            <ProgressBar value={item.percent} tone="info" />
          </li>
        ))}
      </ul>
    </Card>
  );
}
