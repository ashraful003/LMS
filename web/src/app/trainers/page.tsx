import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { TopPerformersCard } from "@/components/cards/TopPerformersCard";
import { UpcomingSessionsListCard } from "@/components/cards/UpcomingSessionsListCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { OverflowMenuButton } from "@/components/common/OverflowMenuButton";
import { TrainerDirectoryCard } from "@/components/tables/TrainerDirectoryCard";
import {
  trainerStats,
  trainers,
  trainerDistribution,
  recentTrainerUpdates,
  topPerformingTrainers,
  upcomingTrainerSessions,
  trainerQuickActions,
} from "@/lib/data/trainers";

export default function TrainersPage() {
  return (
    <AppShell screenLabel="Screen 7" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 7"
        heading="Trainers"
        description="Manage internal trainers, external instructors, expertise, session assignments, and trainer performance across the organization."
        quote="Better People A Brighter Tomorrow"
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {trainerStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrainerDirectoryCard trainers={trainers} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Trainer Distribution"
            centerLabel="Trainers"
            centerValue="48"
            data={trainerDistribution}
            headerAction={<OverflowMenuButton />}
          />
          <FeedCard title="Recent Trainer Updates" items={recentTrainerUpdates} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <TopPerformersCard title="Top Performing Trainers" items={topPerformingTrainers} />
        <UpcomingSessionsListCard title="Upcoming Trainer Sessions" items={upcomingTrainerSessions} />
        <QuickActionsCard actions={trainerQuickActions} layout="list" />
      </div>
    </AppShell>
  );
}
