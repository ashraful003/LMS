import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { RankedProgressCard } from "@/components/cards/RankedProgressCard";
import { MultiLineChartCard } from "@/components/cards/MultiLineChartCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { Select } from "@/components/common/Select";
import { CompetencyMatrixCard } from "@/components/tables/CompetencyMatrixCard";
import { TopSkillGapsCard } from "@/components/tables/TopSkillGapsCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  skillsStats,
  competencyMatrix,
  skillDistribution,
  recentCompetencyUpdates,
  topSkillGaps,
  developmentPriorityAreas,
  competencyTrendLabels,
  competencyTrendSeries,
  skillsQuickActions,
} from "@/lib/data/skills";

export default function SkillsPage() {
  return (
    <AppShell screenLabel="Screen 16" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 16"
        heading="Skills & Competencies"
        description="Track employee skill levels, competency gaps, certifications readiness, and development priorities across the organization."
        stats={orgBannerStatsWithTagline("Skills drive people. People drive progress.")}
        sideText="Better skills build stronger teams."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {skillsStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CompetencyMatrixCard rows={competencyMatrix} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Skill Distribution"
            centerLabel="Skills Tracked"
            centerValue="148"
            data={skillDistribution}
          />
          <FeedCard title="Recent Competency Updates" items={recentCompetencyUpdates} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
        <TopSkillGapsCard title="Top Skill Gaps" rows={topSkillGaps} />
        <RankedProgressCard
          title="Development Priority Areas"
          items={developmentPriorityAreas}
          rowLabel="Priority Area"
          columnLabel="Progress"
        />
        <MultiLineChartCard
          title="Competency Trend"
          labels={competencyTrendLabels}
          series={competencyTrendSeries}
          headerAction={<Select options={["Last 6 Months", "Last 3 Months", "Last 12 Months"]} className="w-36" />}
        />
        <QuickActionsCard actions={skillsQuickActions} layout="list" />
      </div>
    </AppShell>
  );
}
