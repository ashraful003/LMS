import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { UpcomingSessionsListCard } from "@/components/cards/UpcomingSessionsListCard";
import { MultiLineChartCard } from "@/components/cards/MultiLineChartCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { SessionDirectoryCard } from "@/components/tables/SessionDirectoryCard";
import {
  sessionStats,
  sessions,
  sessionFormatDistribution,
  recentSessionUpdates,
  upcomingSessionsList,
  attendanceTrendLabels,
  attendanceTrendSeries,
  sessionQuickActions,
} from "@/lib/data/sessions";

export default function SessionsPage() {
  return (
    <AppShell screenLabel="Screen 8" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 8"
        heading="Sessions"
        description="Manage training sessions, schedules, attendance, delivery mode, and facilitators across the organization."
        quote="People Learn A Brighter Tomorrow"
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {sessionStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SessionDirectoryCard sessions={sessions} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Session Format Distribution"
            centerLabel="Sessions"
            centerValue="142"
            data={sessionFormatDistribution}
          />
          <FeedCard title="Recent Session Updates" items={recentSessionUpdates} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <UpcomingSessionsListCard title="Upcoming Sessions" items={upcomingSessionsList} />
        <MultiLineChartCard
          title="Attendance Trend"
          currentValue="86%"
          labels={attendanceTrendLabels}
          series={attendanceTrendSeries}
        />
        <QuickActionsCard actions={sessionQuickActions} layout="list" />
      </div>
    </AppShell>
  );
}
