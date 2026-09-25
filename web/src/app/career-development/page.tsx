import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { MultiLineChartCard } from "@/components/cards/MultiLineChartCard";
import { SuccessionReadinessCard } from "@/components/cards/SuccessionReadinessCard";
import { Select } from "@/components/common/Select";
import { CareerPathDirectoryCard } from "@/components/tables/CareerPathDirectoryCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  careerDevelopmentStats,
  careerPaths,
  careerPathDistribution,
  recentPathUpdates,
  successionReadiness,
  pathProgressTrendLabels,
  pathProgressTrendSeries,
  careerDevelopmentQuickActions,
} from "@/lib/data/careerDevelopment";

export default function CareerDevelopmentPage() {
  return (
    <AppShell screenLabel="Screen 18" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 18"
        heading="Career Development Paths"
        description="Manage role-based growth paths, succession readiness, career progression frameworks, and employee development journeys across the organization."
        stats={orgBannerStatsWithTagline("Clear paths. Brighter futures.")}
        sideText="Grow careers today for a stronger tomorrow."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {careerDevelopmentStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CareerPathDirectoryCard paths={careerPaths} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Career Path Distribution"
            centerLabel="Career Paths"
            centerValue="24"
            data={careerPathDistribution}
          />
          <FeedCard title="Recent Path Updates" items={recentPathUpdates} />
          <QuickActionsCard actions={careerDevelopmentQuickActions} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <SuccessionReadinessCard title="Succession Readiness" rows={successionReadiness} />
        <MultiLineChartCard
          title="Path Progress Trend"
          labels={pathProgressTrendLabels}
          series={pathProgressTrendSeries}
          headerAction={<Select options={["Last 6 Months", "Last 3 Months", "Last 12 Months"]} className="w-36" />}
        />
      </div>
    </AppShell>
  );
}
