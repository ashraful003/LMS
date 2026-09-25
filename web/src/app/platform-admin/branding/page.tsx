import { BarChart3, Clock, Palette, Globe, RefreshCw, FileText, Eye, Send } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatTileCard } from "@/components/cards/StatTileCard";
import { OrgSelectorCard } from "@/components/cards/OrgSelectorCard";
import { BrandCustomizationCard } from "@/components/cards/BrandCustomizationCard";
import { DomainSubdomainCard } from "@/components/cards/DomainSubdomainCard";
import { EmailBrandingCard } from "@/components/cards/EmailBrandingCard";
import { LoginPageBrandingCard } from "@/components/cards/LoginPageBrandingCard";
import { CertificateBrandingCard } from "@/components/cards/CertificateBrandingCard";
import { LivePreviewCard } from "@/components/cards/LivePreviewCard";
import { BrandingGuidelinesCard } from "@/components/cards/BrandingGuidelinesCard";
import { BrandAssetStatusCard } from "@/components/cards/BrandAssetStatusCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import {
  brandingTenantStats,
  orgOptionsForBranding,
  brandingGuidelines,
  recentBrandingActivity,
  brandAssetStatus,
} from "@/lib/data/tenantBranding";

export default function TenantBrandingPage() {
  return (
    <AppShell
      screenLabel="Screen 5"
      searchPlaceholder="Search organizations, users, courses, or anything..."
      navVariant="platform"
      sidebarFooter={["Building a smarter workforce together.", "Learn · Grow · Perform"]}
      headerTitle="Platform Admin"
      headerBadge="Platform Admin — Screen 5"
      user={{ name: "Platform Admin", org: "Proshikhon" }}
    >
      <PageHero
        breadcrumb="Platform Admin / Tenant Branding"
        heading="Tenant Branding"
        badge="Platform Admin — Screen 5"
        description="Customize each tenant's appearance and brand identity across the learning platform."
        sideText="Empowering organizations through continuous learning."
        sideTextUnderline
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <OrgSelectorCard options={orgOptionsForBranding} />
        <StatTileCard icon={BarChart3} iconTone="info" label="Branded Tenants" value={brandingTenantStats.brandedTenants.value}>
          <p className="mt-1 text-xs text-slate-500">{brandingTenantStats.brandedTenants.helperText}</p>
        </StatTileCard>
        <StatTileCard icon={Clock} iconTone="warning" label="Pending Brand Reviews" value={brandingTenantStats.pendingReviews.value}>
          <p className="mt-1 text-xs text-amber-600">{brandingTenantStats.pendingReviews.note}</p>
        </StatTileCard>
        <StatTileCard icon={Palette} iconTone="neutral" label="Default Theme Usage" value={brandingTenantStats.defaultThemeUsage.value}>
          <p className="mt-1 text-xs text-slate-500">{brandingTenantStats.defaultThemeUsage.note}</p>
        </StatTileCard>
        <StatTileCard icon={Globe} iconTone="info" label="Custom Domains Active" value={brandingTenantStats.customDomainsActive.value}>
          <p className="mt-1 text-xs text-slate-500">{brandingTenantStats.customDomainsActive.helperText}</p>
        </StatTileCard>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="flex flex-col gap-5 lg:col-span-2">
          <BrandCustomizationCard />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <DomainSubdomainCard />
            <EmailBrandingCard />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <LoginPageBrandingCard />
            <CertificateBrandingCard />
          </div>

          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <Button variant="secondary" icon={<RefreshCw className="h-4 w-4" />}>
                Reset to Default
              </Button>
              <div className="flex flex-wrap gap-2.5">
                <Button variant="secondary" icon={<FileText className="h-4 w-4" />}>
                  Save Draft
                </Button>
                <Button variant="secondary" icon={<Eye className="h-4 w-4" />}>
                  Preview Live
                </Button>
                <Button icon={<Send className="h-4 w-4" />}>Publish Branding</Button>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <LivePreviewCard />
          <BrandingGuidelinesCard items={brandingGuidelines} />
          <FeedCard title="Recent Branding Activity" items={recentBrandingActivity} />
          <BrandAssetStatusCard items={brandAssetStatus} />
        </div>
      </div>
    </AppShell>
  );
}
