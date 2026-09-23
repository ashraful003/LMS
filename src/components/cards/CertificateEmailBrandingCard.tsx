import { Award, Pencil } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { FormField } from "@/components/common/FormField";
import type { certificateEmailBranding as CertificateEmailBrandingType } from "@/lib/data/branding";

export function CertificateEmailBrandingCard({ branding }: { branding: typeof CertificateEmailBrandingType }) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-semibold text-ink-900">
          <Award className="h-4 w-4 text-brand-500" />
          Certificate &amp; Email Branding
        </h3>
        <Button variant="secondary" size="sm" icon={<Pencil className="h-3.5 w-3.5" />}>
          Edit
        </Button>
      </div>
      <div className="space-y-4">
        <FormField label="Certificate Footer Text">
          <textarea
            defaultValue={branding.certificateFooterText}
            rows={2}
            className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </FormField>
        <div>
          <p className="mb-1.5 text-sm font-medium text-slate-700">Certificate Signature</p>
          <div className="flex items-center gap-3">
            <div className="flex h-12 flex-1 items-center rounded-lg border border-slate-200 bg-slate-50 px-3 font-signature text-lg italic text-ink-900" style={{ fontFamily: "cursive" }}>
              {branding.certificateSignatureName}
            </div>
            <Button variant="secondary" size="sm">
              Change Signature
            </Button>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">PNG (max 2MB)</p>
        </div>
        <FormField label="Email Header Style">
          <Select options={branding.emailHeaderStyleOptions} defaultValue={branding.emailHeaderStyle} />
        </FormField>
        <FormField label="Email Sender Name">
          <Input defaultValue={branding.emailSenderName} />
        </FormField>
        <FormField label="Email Template">
          <Select options={branding.emailTemplateOptions} defaultValue={branding.emailTemplate} />
        </FormField>
      </div>
    </Card>
  );
}
