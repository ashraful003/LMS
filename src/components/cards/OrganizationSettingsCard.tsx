import { Card, CardHeader } from "@/components/common/Card";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Toggle } from "@/components/common/Toggle";
import { FormField, ToggleField } from "@/components/common/FormField";

export function OrganizationSettingsCard() {
  return (
    <Card>
      <CardHeader title="Organization Settings" />
      <div className="space-y-4">
        <FormField label="Organization Name">
          <Input defaultValue="Acme Corp" />
        </FormField>
        <FormField label="Support Email">
          <Input type="email" defaultValue="support@acmecorp.com" />
        </FormField>
        <FormField label="Time Zone">
          <Select options={["(UTC+6:00) Dhaka", "(UTC+0:00) London", "(UTC-5:00) New York", "(UTC+9:00) Tokyo"]} />
        </FormField>
        <FormField label="Default Language">
          <Select options={["English (US)", "English (UK)", "Spanish", "French"]} />
        </FormField>
        <FormField label="Date Format">
          <Select options={["Jan 28, 2025 (MMM DD, YYYY)", "28/01/2025 (DD/MM/YYYY)", "01/28/2025 (MM/DD/YYYY)"]} />
        </FormField>
        <FormField label="Learning Reminder Frequency">
          <Select options={["Weekly", "Daily", "Bi-weekly", "Monthly"]} />
        </FormField>
        <ToggleField label="Auto Enrollment Default" helperText="Automatically enroll new employees in required learning.">
          <Toggle defaultChecked label="Auto Enrollment Default" />
        </ToggleField>
        <ToggleField label="Maintenance Mode" helperText="Temporarily restrict access for maintenance.">
          <Toggle label="Maintenance Mode" />
        </ToggleField>
      </div>
    </Card>
  );
}
