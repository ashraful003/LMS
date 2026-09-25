import { KeyRound } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Select } from "@/components/common/Select";
import { Toggle } from "@/components/common/Toggle";
import { Button } from "@/components/common/Button";
import { FormField, ToggleField } from "@/components/common/FormField";

export function SecurityAccessCard() {
  return (
    <Card>
      <CardHeader title="Security & Access" />
      <div className="space-y-4">
        <FormField label="Password Policy">
          <Select options={["Strong (min 8 chars, numbers, symbols)", "Medium (min 8 chars)", "Basic (min 6 chars)"]} />
        </FormField>
        <ToggleField label="Multi-Factor Authentication (MFA)" helperText="Require MFA for all users">
          <Toggle defaultChecked label="Multi-Factor Authentication" />
        </ToggleField>

        <div>
          <p className="mb-1.5 text-sm font-medium text-slate-700">SSO / SAML</p>
          <div className="flex items-center justify-between gap-3 rounded-lg bg-emerald-50 p-3">
            <span className="flex items-center gap-2 text-sm font-medium text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Active
            </span>
            <Button variant="secondary" size="sm" icon={<KeyRound className="h-3.5 w-3.5" />}>
              Configure
            </Button>
          </div>
        </div>

        <FormField label="Session Timeout">
          <Select options={["30 minutes", "15 minutes", "1 hour", "4 hours"]} />
        </FormField>
        <FormField label="IP Allowlist" helperText="Leave empty to allow all IP addresses.">
          <textarea
            placeholder="e.g. 192.168.1.0/24, 203.0.113.0/24"
            rows={3}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </FormField>
        <FormField label="Data Retention Period" helperText="Learning data and user records will be retained for this period.">
          <Select options={["3 years", "1 year", "5 years", "Indefinite"]} />
        </FormField>
      </div>
    </Card>
  );
}
