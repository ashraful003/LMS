import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { OrganizationInfoCard } from "@/components/cards/OrganizationInfoCard";
import { LearningProfileSettingsCard } from "@/components/cards/LearningProfileSettingsCard";
import { BrandAssetsCard } from "@/components/cards/BrandAssetsCard";
import { ProfileCompletionCard } from "@/components/cards/ProfileCompletionCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { PrimaryContactsCard } from "@/components/cards/PrimaryContactsCard";
import { OfficeLocationsCard } from "@/components/tables/OfficeLocationsCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  orgProfileStats,
  organizationInfoFields,
  learningProfile,
  brandAssets,
  profileCompletionPercent,
  profileChecklist,
  officeLocations,
  primaryContacts,
  recentOrganizationUpdates,
  organizationQuickActions,
} from "@/lib/data/organization";

export default function OrganizationProfilePage() {
  return (
    <AppShell screenLabel="Screen 25" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 25"
        heading="Organization Profile"
        description="Manage company details, HR-L&D ownership, business information, locations, and learning profile settings across the organization."
        stats={orgBannerStatsWithTagline("A more skilled tomorrow, together.")}
        sideLines={["Empowered", "People", "Stronger", "Organizations"]}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {orgProfileStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
        <OrganizationInfoCard fields={organizationInfoFields} />
        <LearningProfileSettingsCard profile={learningProfile} />
        <BrandAssetsCard companyName={brandAssets.companyName} primaryColor={brandAssets.primaryColor} />
        <ProfileCompletionCard percent={profileCompletionPercent} checklist={profileChecklist} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <OfficeLocationsCard locations={officeLocations} />
        </div>
        <div className="flex flex-col gap-5">
          <FeedCard title="Recent Organization Updates" items={recentOrganizationUpdates} />
          <QuickActionsCard actions={organizationQuickActions} title="Quick Actions" />
        </div>
      </div>

      <PrimaryContactsCard contacts={primaryContacts} />
    </AppShell>
  );
}
