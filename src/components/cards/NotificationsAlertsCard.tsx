import { Card, CardHeader } from "@/components/common/Card";
import { Toggle } from "@/components/common/Toggle";
import type { NotificationRule } from "@/lib/data/settings";

export function NotificationsAlertsCard({ title, rules }: { title: string; rules: NotificationRule[] }) {
  return (
    <Card>
      <CardHeader title={title} />
      <ul className="space-y-3.5">
        {rules.map((rule) => {
          const Icon = rule.icon;
          return (
            <li key={rule.id} className="flex items-center gap-3">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon className="h-4 w-4" />
              </span>
              <Toggle defaultChecked={rule.defaultChecked} label={rule.label} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{rule.label}</p>
              </div>
              <p className="hidden flex-none text-xs text-slate-500 sm:block">{rule.description}</p>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
