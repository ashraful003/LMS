import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { alertPreferenceStatusTone, type AlertPreferenceRow } from "@/lib/data/notificationsAlerts";

export function AlertPreferencesSnapshotCard({ rows }: { rows: AlertPreferenceRow[] }) {
  return (
    <Card>
      <CardHeader title="Alert Preferences Snapshot" action={<ViewAllLink label="Manage" />} />
      <ul className="space-y-4">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <li key={row.id} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                <Icon className="h-4 w-4 flex-none text-slate-400" />
                {row.label}
              </span>
              <Badge label={row.status} tone={alertPreferenceStatusTone[row.status]} withDot={false} />
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
