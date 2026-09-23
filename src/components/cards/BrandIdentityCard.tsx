import { Palette, Pencil } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { FormField } from "@/components/common/FormField";
import type { brandIdentity as BrandIdentityType } from "@/lib/data/branding";

function ColorField({ label, value }: { label: string; value: string }) {
  return (
    <FormField label={label}>
      <div className="flex items-center gap-2">
        <span className="h-10 w-10 flex-none rounded-lg border border-slate-200" style={{ backgroundColor: value }} />
        <Input defaultValue={value} className="uppercase" />
      </div>
    </FormField>
  );
}

export function BrandIdentityCard({ identity }: { identity: typeof BrandIdentityType }) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-semibold text-ink-900">
          <Palette className="h-4 w-4 text-brand-500" />
          Brand Identity
        </h3>
        <Button variant="secondary" size="sm" icon={<Pencil className="h-3.5 w-3.5" />}>
          Edit
        </Button>
      </div>
      <div className="space-y-4">
        <FormField label="Organization Name">
          <Input defaultValue={identity.organizationName} />
        </FormField>
        <FormField label="Tagline / Slogan">
          <Input defaultValue={identity.tagline} />
        </FormField>
        <ColorField label="Primary Brand Color" value={identity.primaryColor} />
        <ColorField label="Secondary Color" value={identity.secondaryColor} />
        <ColorField label="Accent Color" value={identity.accentColor} />
        <FormField label="Font Family">
          <Select options={identity.fontFamilyOptions} defaultValue={identity.fontFamily} />
        </FormField>
        <FormField label="Button Style">
          <Select options={identity.buttonStyleOptions} defaultValue={identity.buttonStyle} />
        </FormField>
        <FormField label="Icon Style">
          <Select options={identity.iconStyleOptions} defaultValue={identity.iconStyle} />
        </FormField>
      </div>
    </Card>
  );
}
