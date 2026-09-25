import { Layers, Users2, Armchair, CalendarClock, CheckCircle2, DollarSign } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { OrganizationHeaderCard } from "@/components/cards/OrganizationHeaderCard";
import { StatTileCard } from "@/components/cards/StatTileCard";
import { OrganizationInfoCard } from "@/components/cards/OrganizationInfoCard";
import { PrimaryAdminCard } from "@/components/cards/PrimaryAdminCard";
import { SeatUtilizationCard } from "@/components/cards/SeatUtilizationCard";
import { SubscriptionBillingCard } from "@/components/cards/SubscriptionBillingCard";
import { UsageAnalyticsCard } from "@/components/cards/UsageAnalyticsCard";
import { TenantHealthComplianceCard } from "@/components/cards/TenantHealthComplianceCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { RecentUsersCard } from "@/components/tables/RecentUsersCard";
import { RecentSupportTicketsCard } from "@/components/tables/RecentSupportTicketsCard";
import { ProgressBar } from "@/components/common/ProgressBar";
import { getOrganizationDetail } from "@/lib/data/organizationDetail";

export default function OrganizationDetailPage({ params }: { params: { id: string } }) {
  const org = getOrganizationDetail(params.id);

  return (
    <AppShell
      screenLabel="Screen 4"
      searchPlaceholder="Search organizations, users, courses, or anything..."
      navVariant="platform"
      sidebarFooter={["Building a smarter workforce together.", "Learn · Grow · Perform"]}
      headerTitle="Platform Admin"
      headerBadge="Platform Admin — Screen 4"
      user={{ name: "Platform Admin", org: "Proshikhon" }}
    >
      <PageHero
        breadcrumb={`Platform Admin / Organizations / ${org.name}`}
        heading="Organization Details"
        badge="Platform Admin — Screen 4"
        description="View and manage organization details, subscription, usage, and activity."
        sideText="Empowering organizations through continuous learning."
        sideTextUnderline
      />

      <OrganizationHeaderCard code={org.code} name={org.name} tagline={org.tagline} status={org.status} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <StatTileCard icon={Layers} iconTone="info" label="Plan Type" value={org.planType}>
          <p className="mt-1 text-xs text-slate-500">{org.planNote}</p>
        </StatTileCard>
        <StatTileCard icon={Users2} iconTone="info" label="Active Learners" value={org.activeLearners.toLocaleString()}>
          <p className="mt-1 text-xs text-emerald-600">{org.activeLearnersTrend}</p>
        </StatTileCard>
        <StatTileCard icon={Armchair} iconTone="info" label="Seats (Used / Allocated)" value={`${org.seatsUsed.toLocaleString()} / ${org.seatsTotal.toLocaleString()}`}>
          <p className="mt-1 mb-1.5 text-xs text-slate-500">{org.seatPercent}% utilization</p>
          <ProgressBar value={org.seatPercent} tone="info" />
        </StatTileCard>
        <StatTileCard icon={CalendarClock} iconTone="info" label="Renewal Date" value={org.renewalDate}>
          <p className="mt-1 text-xs text-amber-600">{org.renewalNote}</p>
        </StatTileCard>
        <StatTileCard icon={CheckCircle2} iconTone="success" label="Organization Status" value={org.status}>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-emerald-600">
            <span className="h-1.5 w-1.5 flex-none rounded-full bg-emerald-500" />
            All systems operational
          </p>
        </StatTileCard>
        <StatTileCard icon={DollarSign} iconTone="info" label="Monthly Revenue" value={org.monthlyRevenue}>
          <p className="mt-1 text-xs text-slate-500">{org.revenueNote}</p>
        </StatTileCard>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
        <OrganizationInfoCard title="Organization Profile" fields={org.profileFields} />
        <PrimaryAdminCard admin={org.admin} />
        <SeatUtilizationCard used={org.seatsUsed} total={org.seatsTotal} percent={org.seatPercent} breakdown={org.seatBreakdown} />
        <SubscriptionBillingCard fields={org.billingFields} paymentMethod={org.paymentMethod} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <UsageAnalyticsCard
            learnerGrowthLabels={org.learnerGrowthLabels}
            learnerGrowthValues={org.learnerGrowthValues}
            learnerGrowthTotal={org.learnerGrowthTotal}
            learnerGrowthTrend={org.learnerGrowthTrend}
            courseActivityValues={org.courseActivityValues}
            courseActivityTotal={org.courseActivityTotal}
            courseActivityTrend={org.courseActivityTrend}
          />
        </div>
        <div className="flex flex-col gap-5">
          <TenantHealthComplianceCard items={org.complianceItems} />
          <FeedCard title="Recent Activity" items={org.recentActivity} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <RecentUsersCard members={org.teamMembers} />
        <RecentSupportTicketsCard tickets={org.supportTickets} />
      </div>
    </AppShell>
  );
}
