import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { OrgLogo } from "@/components/common/OrgLogo";
import { Badge } from "@/components/common/Badge";
import { requestStatusTone, type UpgradeRequest } from "@/lib/data/seatManagement";

export function UpgradeRequestsCard({ requests }: { requests: UpgradeRequest[] }) {
  return (
    <Card>
      <CardHeader title="Upgrade Requests" action={<ViewAllLink label="View All" />} />
      <ul className="space-y-4">
        {requests.map((request) => (
          <li key={request.id} className="flex items-start gap-3">
            <OrgLogo code={request.code} name={request.name} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink-900">{request.name}</p>
              <p className="truncate text-xs text-slate-500">{request.detail}</p>
            </div>
            <div className="flex flex-none flex-col items-end gap-1.5">
              <Badge label={request.status} tone={requestStatusTone[request.status]} />
              <span className="text-xs text-slate-400">{request.meta}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
