import { ShieldCheck } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Toggle } from "@/components/common/Toggle";
import { Button } from "@/components/common/Button";
import { SettingsRow } from "@/components/common/SettingsRow";

export function PlatformSecurityAccessCard() {
  return (
    <Card>
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
          <ShieldCheck className="h-4.5 w-4.5" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-ink-900">Security &amp; Access</h3>
          <p className="text-sm text-slate-500">Manage security policies, access control, and data protection.</p>
        </div>
      </div>
      <div className="space-y-4">
        <SettingsRow label="Session Timeout">
          <Select options={["30 minutes", "15 minutes", "1 hour", "4 hours"]} />
        </SettingsRow>
        <SettingsRow label="Multi-Factor Authentication">
          <div className="flex items-center gap-2.5">
            <Toggle defaultChecked label="Multi-Factor Authentication" />
            <span className="text-sm text-slate-500">Enforced for all admins</span>
          </div>
        </SettingsRow>
        <SettingsRow label="Password Policy">
          <Select options={["Strong (min 12 characters)", "Medium (min 8 characters)", "Basic (min 6 characters)"]} />
        </SettingsRow>
        <SettingsRow label="SSO / SAML">
          <div className="flex items-center gap-2.5">
            <Toggle defaultChecked label="SSO / SAML" />
            <span className="text-sm text-slate-500">Enabled</span>
            <Button variant="secondary" size="sm" className="ml-auto">
              Configure
            </Button>
          </div>
        </SettingsRow>
        <SettingsRow label="IP Allowlist">
          <Input placeholder="e.g. 203.0.113.0/24, 198.51.100.0/24" />
        </SettingsRow>
        <SettingsRow label="Data Retention Period">
          <Select options={["3 years", "1 year", "5 years", "Indefinite"]} />
        </SettingsRow>
        <SettingsRow label="Admin Approval Required" helperText="New admin accounts require approval.">
          <div className="flex items-center gap-2.5">
            <Toggle defaultChecked label="Admin Approval Required" />
            <span className="text-sm text-slate-500">Enabled</span>
          </div>
        </SettingsRow>
      </div>
    </Card>
  );
}
