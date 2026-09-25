import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { BrandIdentityCard } from "@/components/cards/BrandIdentityCard";
import { LogoVisualAssetsCard } from "@/components/cards/LogoVisualAssetsCard";
import { PlatformPreviewCard } from "@/components/cards/PlatformPreviewCard";
import { CertificateEmailBrandingCard } from "@/components/cards/CertificateEmailBrandingCard";
import { ThemePresetsCard } from "@/components/tables/ThemePresetsCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { PrimaryContactsCard } from "@/components/cards/PrimaryContactsCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  brandingStats,
  brandIdentity,
  visualAssets,
  platformPreviewTabs,
  certificateEmailBranding,
  themePresets,
  recentBrandUpdates,
  brandingQuickActions,
  brandingPrimaryContacts,
} from "@/lib/data/branding";

export default function BrandingSettingsPage() {
  return (
    <AppShell screenLabel="Screen 26" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 26"
        heading="Branding Settings"
        description="Manage your organization's logo, colors, typography, email and certificate branding, and visual identity across the learning platform."
        stats={orgBannerStatsWithTagline("A more skilled tomorrow, together.")}
        sideLines={["Empowered", "People", "Stronger", "Organizations"]}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {brandingStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <BrandIdentityCard identity={brandIdentity} />
        <LogoVisualAssetsCard assets={visualAssets} />
        <PlatformPreviewCard tabs={platformPreviewTabs} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
        <CertificateEmailBrandingCard branding={certificateEmailBranding} />
        <div className="sm:col-span-2 2xl:col-span-2">
          <ThemePresetsCard themes={themePresets} />
        </div>
        <div className="flex flex-col gap-5">
          <FeedCard title="Recent Brand Updates" items={recentBrandUpdates} />
          <QuickActionsCard actions={brandingQuickActions} title="Quick Actions" />
        </div>
      </div>

      <PrimaryContactsCard contacts={brandingPrimaryContacts} />
    </AppShell>
  );
}
