import { GraduationCap } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { FormField } from "@/components/common/FormField";

export function BrandingCommunicationCard() {
  return (
    <Card>
      <CardHeader title="Branding & Communication" />
      <div className="space-y-4">
        <div>
          <p className="mb-1.5 text-sm font-medium text-slate-700">Organization Logo</p>
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-24 flex-none items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2">
              <span className="flex h-7 w-7 flex-none items-center justify-center rounded-md bg-brand-600 text-white">
                <GraduationCap className="h-4 w-4" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-[11px] font-bold text-ink-900">Proshikhon</span>
                <span className="block text-[8px] text-slate-400">Learn &middot; Grow &middot; Perform</span>
              </span>
            </div>
            <Button variant="secondary" size="sm">
              Change Logo
            </Button>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">Recommended size: 200&times;60 px PNG, JPG or SVG</p>
        </div>

        <FormField label="Primary Brand Color">
          <div className="flex items-center gap-2">
            <span className="h-10 w-10 flex-none rounded-lg border border-slate-200" style={{ backgroundColor: "#2563EB" }} />
            <Input defaultValue="#2563EB" className="uppercase" />
          </div>
        </FormField>
        <FormField label="Button Style">
          <Select options={["Rounded (Default)", "Square", "Pill"]} />
        </FormField>
        <FormField label="Email Template Style">
          <Select options={["Modern (With Header Image)", "Classic", "Minimal"]} />
        </FormField>
        <FormField label="Announcement Sender Name">
          <Input defaultValue="Acme Corp Learning Team" />
        </FormField>
        <FormField label="Certificate Footer Text">
          <Input defaultValue="Skills for a Brighter Tomorrow" />
        </FormField>
      </div>
    </Card>
  );
}
