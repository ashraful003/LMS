import { Settings as SettingsIcon } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Toggle } from "@/components/common/Toggle";
import { SettingsRow } from "@/components/common/SettingsRow";

export function PlatformGeneralSettingsCard() {
  return (
    <Card>
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <SettingsIcon className="h-4.5 w-4.5" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-ink-900">General Platform Settings</h3>
          <p className="text-sm text-slate-500">Basic platform configuration and system preferences.</p>
        </div>
      </div>
      <div className="space-y-4">
        <SettingsRow label="Platform Name">
          <Input defaultValue="Proshikhon Learning Platform" />
        </SettingsRow>
        <SettingsRow label="Support Email">
          <Input type="email" defaultValue="support@proshikhon.com" />
        </SettingsRow>
        <SettingsRow label="Default Timezone">
          <Select options={["(UTC+6:00) Dhaka, Bangladesh", "(UTC+0:00) London", "(UTC-5:00) New York", "(UTC+9:00) Tokyo"]} />
        </SettingsRow>
        <SettingsRow label="Date Format">
          <Select options={["MMM DD, YYYY (Nov 16, 2024)", "DD/MM/YYYY (16/11/2024)", "MM/DD/YYYY (11/16/2024)"]} />
        </SettingsRow>
        <SettingsRow label="Default Language">
          <Select options={["English (US)", "English (UK)", "Spanish", "French"]} />
        </SettingsRow>
        <SettingsRow label="Maintenance Mode" helperText="When enabled, platform will be in maintenance mode.">
          <Toggle label="Maintenance Mode" />
          <span className="ml-2.5 align-middle text-sm text-slate-500">Disabled</span>
        </SettingsRow>
      </div>
    </Card>
  );
}
