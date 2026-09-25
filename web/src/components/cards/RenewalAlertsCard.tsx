import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { OrgLogo } from "@/components/common/OrgLogo";
import { Badge } from "@/components/common/Badge";
import { renewalUrgencyTone, type RenewalAlert } from "@/lib/data/seatManagement";

export function RenewalAlertsCard({ alerts }: { alerts: RenewalAlert[] }) {
  return (
    <Card>
      <CardHeader title="Renewal Alerts" action={<ViewAllLink label="View All" />} />
      <ul className="space-y-4">
        {alerts.map((alert) => (
          <li key={alert.id} className="flex items-start gap-3">
            <OrgLogo code={alert.code} name={alert.name} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink-900">{alert.name}</p>
              <p className="truncate text-xs text-slate-500">{alert.detail}</p>
            </div>
            <div className="flex flex-none flex-col items-end gap-1.5">
              <Badge label={alert.urgency} tone={renewalUrgencyTone[alert.urgency]} />
              <span className="text-xs text-slate-400">{alert.date}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
