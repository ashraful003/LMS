import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { BarChartCard } from "@/components/cards/BarChartCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { TodaysScheduleCard } from "@/components/cards/TodaysScheduleCard";
import { CalendarDeadlinesCard } from "@/components/cards/CalendarDeadlinesCard";
import { TrainingCalendarCard } from "@/components/calendar/TrainingCalendarCard";
import { UpcomingEventsTableCard } from "@/components/tables/UpcomingEventsTableCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  calendarStats,
  januaryEvents,
  todaysSchedule,
  calendarDeadlines,
  eventTypeDistribution,
  upcomingEventsList,
  roomUtilization,
  calendarQuickActions,
} from "@/lib/data/calendar";

export default function CalendarPage() {
  return (
    <AppShell screenLabel="Screen 19" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 19"
        heading="Learning Calendar & Events"
        description="Plan, track, and manage training schedules, learning events, sessions, deadlines, and departmental activities across the organization."
        stats={orgBannerStatsWithTagline("A more skilled tomorrow, together.")}
        sideLines={["Plan today", "Build skills tomorrow", "Stronger together"]}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {calendarStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrainingCalendarCard year={2025} month={0} events={januaryEvents} />
        </div>
        <div className="flex flex-col gap-5">
          <TodaysScheduleCard title="Today's Schedule" items={todaysSchedule} />
          <CalendarDeadlinesCard title="Upcoming Deadlines" items={calendarDeadlines} />
          <DonutOverviewCard
            title="Event Type Distribution"
            centerLabel="Events"
            centerValue="42"
            data={eventTypeDistribution}
          />
          <QuickActionsCard actions={calendarQuickActions} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <UpcomingEventsTableCard title="Upcoming Events" rows={upcomingEventsList} />
        <BarChartCard
          title="Room Utilization (This Month)"
          legendLabel="Utilization"
          data={roomUtilization}
          max={100}
          formatValue={(v) => `${v}%`}
        />
      </div>
    </AppShell>
  );
}
