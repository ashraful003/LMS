import { Settings, Pencil, Info } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Select } from "@/components/common/Select";
import { Input } from "@/components/common/Input";
import { Toggle } from "@/components/common/Toggle";
import { FormField, ToggleField } from "@/components/common/FormField";
import type { learningProfile as LearningProfileType } from "@/lib/data/organization";

export function LearningProfileSettingsCard({ profile }: { profile: typeof LearningProfileType }) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-semibold text-ink-900">
          <Settings className="h-4 w-4 text-brand-500" />
          Learning Profile Settings
        </h3>
        <Button variant="secondary" size="sm" icon={<Pencil className="h-3.5 w-3.5" />}>
          Edit
        </Button>
      </div>
      <div className="space-y-4">
        <FormField label="Default Time Zone">
          <Select options={profile.timeZoneOptions} defaultValue={profile.defaultTimeZone} />
        </FormField>
        <FormField label="Language">
          <Select options={profile.languageOptions} defaultValue={profile.language} />
        </FormField>
        <FormField label="Learning Year Start">
          <Select options={profile.learningYearStartOptions} defaultValue={profile.learningYearStart} />
        </FormField>
        <ToggleField label="Auto-Enrollment Enabled" helperText="Automatically enroll new employees in mandatory training">
          <Toggle defaultChecked={profile.autoEnrollmentEnabled} label="Auto-Enrollment Enabled" />
        </ToggleField>
        <FormField label="Certificate Naming Format">
          <Input defaultValue={profile.certificateNamingFormat} />
        </FormField>
        <FormField label="Employee ID Format">
          <Input defaultValue={profile.employeeIdFormat} />
        </FormField>
        <p className="flex items-start gap-2 text-xs text-slate-500">
          <Info className="mt-0.5 h-3.5 w-3.5 flex-none text-slate-400" />
          These settings apply to all learning programs across your organization.
        </p>
      </div>
    </Card>
  );
}
