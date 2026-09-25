import { Building2, Users, CreditCard, Palette, FileText, Calendar, UploadCloud, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { WizardStepper } from "@/components/cards/WizardStepper";
import { FormSectionCard } from "@/components/cards/FormSectionCard";
import { SetupSummaryCard } from "@/components/cards/SetupSummaryCard";
import { PricingNoticeCard } from "@/components/cards/PricingNoticeCard";
import { WhatsIncludedCard } from "@/components/cards/WhatsIncludedCard";
import { SecurityComplianceCard } from "@/components/cards/SecurityComplianceCard";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { PasswordInput } from "@/components/common/PasswordInput";
import { NumberStepperInput } from "@/components/common/NumberStepperInput";
import { TagsInput } from "@/components/common/TagsInput";
import { CharCountTextarea } from "@/components/common/CharCountTextarea";
import { FormField, ToggleField } from "@/components/common/FormField";
import { Toggle } from "@/components/common/Toggle";
import {
  wizardSteps,
  industryOptions,
  companySizeOptions,
  countryOptions,
  countryCodeOptions,
  roleOptions,
  planTypeOptions,
  billingCycleOptions,
  organizationSummaryFields,
  subscriptionSummaryFields,
  whatsIncluded,
} from "@/lib/data/addOrganization";

export default function AddOrganizationPage() {
  return (
    <AppShell
      screenLabel="Screen 3"
      searchPlaceholder="Search organizations, users, courses, or anything..."
      navVariant="platform"
      sidebarFooter={["Building a smarter workforce together.", "Learn · Grow · Perform"]}
      headerTitle="Platform Admin"
      headerBadge="Platform Admin — Screen 3"
      user={{ name: "Platform Admin", org: "Proshikhon" }}
    >
      <PageHero
        heading="Add Organization"
        badge="Platform Admin — Screen 3"
        description="Create a new tenant organization and configure access, seats, branding, and subscription details."
        sideText="Empower organizations to learn, grow and perform."
        sideTextUnderline
      />

      <WizardStepper steps={wizardSteps} activeIndex={0} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="flex flex-col gap-5 lg:col-span-2">
          <FormSectionCard icon={Building2} title="Organization Information" description="Basic details about the organization.">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <FormField label="Organization Name *">
                <Input placeholder="e.g. Acme Corporation" />
              </FormField>
              <FormField label="Industry *">
                <Select options={industryOptions} />
              </FormField>
              <FormField label="Company Size *">
                <Select options={companySizeOptions} />
              </FormField>
              <FormField label="Contact Email *">
                <Input type="email" placeholder="e.g. contact@acme.com" />
              </FormField>
              <FormField label="Phone Number">
                <div className="flex gap-2">
                  <Select options={countryCodeOptions} className="w-20 flex-none" />
                  <Input placeholder="(201) 555-0123" className="flex-1" />
                </div>
              </FormField>
              <FormField label="Country / Region *">
                <Select options={countryOptions} />
              </FormField>
            </div>
          </FormSectionCard>

          <FormSectionCard icon={Users} title="Organization Admin" description="Create the primary admin account for this organization.">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <FormField label="Admin Full Name *">
                <Input placeholder="e.g. Sarah Khan" />
              </FormField>
              <FormField label="Work Email *">
                <Input type="email" placeholder="e.g. admin@acme.com" />
              </FormField>
              <FormField label="Temporary Password *">
                <PasswordInput placeholder="••••••••••••" />
              </FormField>
              <FormField label="Role *">
                <Select options={roleOptions} />
              </FormField>
            </div>
          </FormSectionCard>

          <FormSectionCard icon={CreditCard} title="Subscription Setup" description="Select a plan and configure seats, billing, and trial options.">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
              <FormField label="Plan Type *">
                <Select options={planTypeOptions} />
              </FormField>
              <FormField label="Number of Seats *">
                <NumberStepperInput defaultValue={50} min={1} />
              </FormField>
              <FormField label="Billing Cycle *">
                <Select options={billingCycleOptions} />
              </FormField>
              <FormField label="Start Date *">
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input type="text" defaultValue="Jun 14, 2025" className="pl-9" />
                </div>
              </FormField>
              <ToggleField label="Enable Free Trial" helperText="14 days free trial">
                <Toggle defaultChecked label="Enable Free Trial" />
              </ToggleField>
            </div>
          </FormSectionCard>

          <FormSectionCard icon={Palette} title="Branding & Access" description="Customize the organization's appearance and configure domain and access settings.">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FormField label="Organization Logo">
                <div className="flex h-24 flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-slate-200 text-center">
                  <UploadCloud className="h-5 w-5 text-brand-500" />
                  <span className="text-sm font-medium text-brand-600">Upload logo</span>
                  <span className="text-xs text-slate-400">PNG, JPG or SVG (Max 2MB)</span>
                </div>
              </FormField>
              <FormField label="Primary Brand Color" helperText="This color will be used in the organization's dashboard and communications.">
                <div className="flex items-center gap-2">
                  <span className="h-10 w-10 flex-none rounded-lg border border-slate-200 bg-brand-600" />
                  <Input defaultValue="#2563EB" className="uppercase" />
                </div>
              </FormField>
              <FormField label="Custom Domain / Subdomain">
                <div className="flex items-center gap-1.5">
                  <Input placeholder="e.g. acme" className="flex-1" />
                  <span className="flex-none text-sm text-slate-500">.proshikhon.com</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-500">Leave blank to use default subdomain</p>
                <div className="mt-3">
                  <ToggleField label="Enable SSO (Single Sign-On)" helperText="Allow users to sign in with SAML or OAuth">
                    <Toggle label="Enable SSO" />
                  </ToggleField>
                </div>
              </FormField>
            </div>
          </FormSectionCard>

          <FormSectionCard icon={FileText} title="Compliance / Notes (Optional)" description="Add any additional information, tags, or compliance notes.">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Tags" helperText="Press Enter to add tags">
                <TagsInput placeholder="e.g. enterprise, education, priority" />
              </FormField>
              <FormField label="Internal Notes">
                <CharCountTextarea placeholder="Add any notes about this organization..." maxLength={500} rows={3} />
              </FormField>
            </div>
          </FormSectionCard>
        </div>

        <div className="flex flex-col gap-5">
          <SetupSummaryCard organizationFields={organizationSummaryFields} subscriptionFields={subscriptionSummaryFields} />
          <PricingNoticeCard />
          <WhatsIncludedCard items={whatsIncluded} />
          <SecurityComplianceCard />
        </div>
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <Button variant="secondary">Cancel</Button>
          <Button variant="secondary">Save Draft</Button>
          <Button>
            Continue
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </AppShell>
  );
}
