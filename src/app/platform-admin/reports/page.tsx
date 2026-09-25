import { FileText, Building2, CheckCircle2, TrendingUp, Award, Heart } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatTileCard } from "@/components/cards/StatTileCard";
import { GlobalReportFiltersCard } from "@/components/cards/GlobalReportFiltersCard";
import { TrendChartCard } from "@/components/cards/TrendChartCard";
import { RankedProgressCard } from "@/components/cards/RankedProgressCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { KeyInsightsCard } from "@/components/cards/KeyInsightsCard";
import { TopPerformingOrganizationsCard } from "@/components/tables/TopPerformingOrganizationsCard";
import { GlobalScheduledReportsCard } from "@/components/tables/GlobalScheduledReportsCard";
import { RecentReportActivityCard } from "@/components/tables/RecentReportActivityCard";
import { BarChart } from "@/components/charts/BarChart";
import { LineChart } from "@/components/charts/LineChart";
import {
  globalReportsStats,
  platformGrowthLabels,
  platformGrowthValues,
  platformGrowthSummary,
  learnerEngagementLabels,
  learnerEngagementValues,
  learnerEngagementSummary,
  courseCompletionByOrg,
  certificatesByMonthLabels,
  certificatesByMonthValues,
  certificatesByMonthSummary,
  topIndustriesByAdoption,
  keyInsights,
  topPerformingOrganizations,
  globalScheduledReports,
  recentReportActivity,
} from "@/lib/data/globalReports";

const formatK = (v: number) => (v >= 1000 ? `${Math.round(v / 100) / 10}K` : `${v}`);

export default function PlatformGlobalReportsPage() {
  const platformGrowthData = platformGrowthLabels.map((label, i) => ({ label, value: platformGrowthValues[i] }));
  const learnerEngagementData = learnerEngagementLabels.map((label, i) => ({ label, value: learnerEngagementValues[i] }));
  const certificatesByMonthData = certificatesByMonthLabels.map((label, i) => ({ label, value: certificatesByMonthValues[i] }));

  return (
    <AppShell
      screenLabel="Screen 10"
      searchPlaceholder="Search organizations, users, courses, or anything..."
      navVariant="platform"
      sidebarFooter={["Empowering People Building Brighter Tomorrows", "Learn · Grow · Perform"]}
      headerTitle="Platform Admin"
      headerBadge="Platform Admin — Screen 10"
      user={{ name: "Platform Admin", org: "Super Administrator" }}
    >
      <PageHero
        breadcrumb="Platform Admin — Screen 10"
        heading="Global Reports"
        description="Track platform-wide learning, adoption, and performance across all organizations."
        sideLines={["Data-driven learning.", "Stronger organizations", "A smarter tomorrow."]}
        sideLinesAccentFrom={99}
        sideDescription="Turning learning data into measurable impact across every organization."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <StatTileCard icon={FileText} iconTone="info" label="Total Reports Generated" value={globalReportsStats.totalReports.value}>
          <p className="mt-1 text-xs text-emerald-600">{globalReportsStats.totalReports.helperText}</p>
          <p className="text-xs text-slate-500">{globalReportsStats.totalReports.note}</p>
        </StatTileCard>
        <StatTileCard icon={Building2} iconTone="info" label="Active Organizations Reporting" value={globalReportsStats.activeOrgsReporting.value}>
          <p className="mt-1 text-xs text-emerald-600">{globalReportsStats.activeOrgsReporting.helperText}</p>
          <p className="text-xs text-slate-500">{globalReportsStats.activeOrgsReporting.note}</p>
        </StatTileCard>
        <StatTileCard icon={CheckCircle2} iconTone="success" label="Avg. Course Completion Rate" value={globalReportsStats.avgCompletionRate.value}>
          <p className="mt-1 text-xs text-emerald-600">{globalReportsStats.avgCompletionRate.helperText}</p>
          <p className="text-xs text-slate-500">{globalReportsStats.avgCompletionRate.note}</p>
        </StatTileCard>
        <StatTileCard icon={TrendingUp} iconTone="info" label="Monthly Learner Growth" value={globalReportsStats.monthlyLearnerGrowth.value}>
          <p className="mt-1 text-xs text-emerald-600">{globalReportsStats.monthlyLearnerGrowth.helperText}</p>
          <p className="text-xs text-slate-500">{globalReportsStats.monthlyLearnerGrowth.note}</p>
        </StatTileCard>
        <StatTileCard icon={Award} iconTone="success" label="Certificates Issued" value={globalReportsStats.certificatesIssued.value}>
          <p className="mt-1 text-xs text-emerald-600">{globalReportsStats.certificatesIssued.helperText}</p>
          <p className="text-xs text-slate-500">{globalReportsStats.certificatesIssued.note}</p>
        </StatTileCard>
        <StatTileCard icon={Heart} iconTone="danger" label="Engagement Score" value={globalReportsStats.engagementScore.value}>
          <p className="mt-1 text-xs text-emerald-600">{globalReportsStats.engagementScore.helperText}</p>
          <p className="text-xs text-slate-500">{globalReportsStats.engagementScore.note}</p>
        </StatTileCard>
      </div>

      <GlobalReportFiltersCard />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <TrendChartCard
          title="Platform Growth"
          description="New learners across all organizations"
          value={platformGrowthSummary.value}
          trend={platformGrowthSummary.trend}
        >
          <BarChart data={platformGrowthData} color="#3b82f6" hideValueLabels formatValue={formatK} />
        </TrendChartCard>
        <TrendChartCard
          title="Learner Engagement Trend"
          description="Average daily active learners"
          value={learnerEngagementSummary.value}
          trend={learnerEngagementSummary.trend}
        >
          <LineChart data={learnerEngagementData} max={20000} formatValue={formatK} />
        </TrendChartCard>
        <RankedProgressCard title="Course Completion by Organization" items={courseCompletionByOrg} description="Completion rate (Top 5 organizations)" />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <TrendChartCard
          title="Certificates Issued by Month"
          description="Total certificates issued platform-wide"
          value={certificatesByMonthSummary.value}
          trend={certificatesByMonthSummary.trend}
        >
          <BarChart data={certificatesByMonthData} color="#22c55e" hideValueLabels formatValue={formatK} />
        </TrendChartCard>
        <DonutOverviewCard title="Top Industries by Adoption" centerLabel="Total Learners" centerValue="42,680" data={topIndustriesByAdoption} />
        <KeyInsightsCard items={keyInsights} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <TopPerformingOrganizationsCard organizations={topPerformingOrganizations} />
        <GlobalScheduledReportsCard rows={globalScheduledReports} />
        <RecentReportActivityCard rows={recentReportActivity} />
      </div>
    </AppShell>
  );
}
