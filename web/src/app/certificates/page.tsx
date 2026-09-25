import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { UpcomingExpirationsCard } from "@/components/cards/UpcomingExpirationsCard";
import { MultiLineChartCard } from "@/components/cards/MultiLineChartCard";
import { RankedProgressCard } from "@/components/cards/RankedProgressCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { CertificateDirectoryCard } from "@/components/tables/CertificateDirectoryCard";
import {
  certificateStats,
  certificates,
  certificateStatusDistribution,
  recentCertificateUpdates,
  upcomingExpirations,
  certificateIssuanceTrendLabels,
  certificateIssuanceTrendSeries,
  topCertifiedDepartments,
  certificateQuickActions,
} from "@/lib/data/certificates";

export default function CertificatesPage() {
  return (
    <AppShell screenLabel="Screen 10" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 10"
        heading="Certificates"
        description="Manage certificate templates, issued certificates, verification status, expiries, and employee recognition across the organization."
        sideText="Recognizing people today for a brighter tomorrow."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {certificateStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="flex flex-col gap-5 lg:col-span-2">
          <CertificateDirectoryCard certificates={certificates} />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <UpcomingExpirationsCard title="Upcoming Expirations" items={upcomingExpirations} />
            <MultiLineChartCard
              title="Certificate Issuance Trend"
              currentValue="180"
              labels={certificateIssuanceTrendLabels}
              series={certificateIssuanceTrendSeries}
              max={200}
              formatY={(v) => `${v}`}
            />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Certificate Status Distribution"
            centerLabel="Certificates"
            centerValue="1,240"
            data={certificateStatusDistribution}
          />
          <FeedCard title="Recent Certificate Updates" items={recentCertificateUpdates} />
          <RankedProgressCard
            title="Top Certified Departments"
            items={topCertifiedDepartments}
            columnLabel="% of Employees"
          />
          <QuickActionsCard actions={certificateQuickActions} />
        </div>
      </div>
    </AppShell>
  );
}
