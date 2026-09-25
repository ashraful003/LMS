import { Bell } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Toggle } from "@/components/common/Toggle";
import { Select } from "@/components/common/Select";
import { ToggleField } from "@/components/common/FormField";

const rules = [
  { id: "email-alerts", label: "Email Alerts", description: "Important system alerts and updates" },
  { id: "in-app-alerts", label: "In-App Alerts", description: "Notifications within the platform" },
  { id: "incident-notifications", label: "Incident Notifications", description: "Critical system incidents and outages" },
  { id: "billing-reminders", label: "Billing Reminders", description: "Payment and subscription updates" },
  { id: "weekly-reports", label: "Weekly Reports", description: "Weekly platform summary reports" },
];

export function PlatformNotificationPreferencesCard() {
  return (
    <Card>
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Bell className="h-4.5 w-4.5" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-ink-900">Notification Preferences</h3>
          <p className="text-sm text-slate-500">Configure system notifications and alert preferences.</p>
        </div>
      </div>
      <div className="space-y-4">
        {rules.map((rule) => (
          <ToggleField key={rule.id} label={rule.label} helperText={rule.description}>
            <Toggle defaultChecked label={rule.label} />
          </ToggleField>
        ))}
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
          <span className="text-sm font-medium text-slate-600 sm:w-2/5 sm:flex-none">Digest Frequency</span>
          <div className="min-w-0 sm:w-3/5 sm:flex-1">
            <Select options={["Weekly", "Daily", "Monthly", "Never"]} />
            <p className="mt-1.5 text-xs text-slate-500">Summary of non-critical activity</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
