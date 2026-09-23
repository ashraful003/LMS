import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { MultiLineChartCard } from "@/components/cards/MultiLineChartCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { AnnouncementDirectoryCard } from "@/components/tables/AnnouncementDirectoryCard";
import { UpcomingScheduledCard } from "@/components/tables/UpcomingScheduledCard";
import { RankedTableCard } from "@/components/tables/RankedTableCard";
import {
  announcementStats,
  announcements,
  announcementTypeDistribution,
  recentAnnouncementUpdates,
  upcomingScheduledAnnouncements,
  engagementTrendLabels,
  engagementTrendSeries,
  topPerformingAnnouncements,
  announcementQuickActions,
} from "@/lib/data/announcements";

export default function AnnouncementsPage() {
  return (
    <AppShell screenLabel="Screen 12" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 12"
        heading="Announcements"
        description="Create, schedule, publish, and track company-wide learning announcements, updates, reminders, and internal communications across the organization."
        sideText="Insights today for a brighter tomorrow."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {announcementStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AnnouncementDirectoryCard announcements={announcements} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Announcement Type Distribution"
            centerLabel="Announcements"
            centerValue="84"
            data={announcementTypeDistribution}
          />
          <FeedCard title="Recent Announcement Updates" items={recentAnnouncementUpdates} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <UpcomingScheduledCard title="Upcoming Scheduled Announcements" items={upcomingScheduledAnnouncements} />
        <MultiLineChartCard
          title="Engagement Trend"
          currentValue="72%"
          labels={engagementTrendLabels}
          series={engagementTrendSeries}
        />
        <RankedTableCard
          title="Top Performing Announcements"
          rows={topPerformingAnnouncements}
          rowLabel="Announcement Title"
          valueLabel="Engagement Rate"
        />
      </div>

      <QuickActionsCard actions={announcementQuickActions} columns={4} />
    </AppShell>
  );
}
