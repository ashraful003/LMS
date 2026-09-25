import { ClipboardCheck, UserCheck2, Download, Map, CheckCircle2, TrendingUp, Award, BarChart2, Target } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { RankedProgressItem } from "@/components/cards/RankedProgressCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";
import type { LineSeries } from "@/components/charts/MultiLineChart";

export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

export const skillLevelTone: Record<SkillLevel, StatusTone> = {
  Beginner: "danger",
  Intermediate: "warning",
  Advanced: "success",
};

export const skillColumns = ["Leadership", "Communication", "Technical Skills", "Problem Solving", "Digital Literacy"] as const;

export interface CompetencyRow {
  id: string;
  department: string;
  levels: SkillLevel[]; // one per skillColumns entry
  avgScore: number;
}

export const skillsStats: StatCardData[] = [
  { id: "total-skills-tracked", label: "Total Skills Tracked", value: "148", icon: "Layers", iconTone: "info", trend: { direction: "up", label: "+12% vs last month" } },
  { id: "employees-assessed", label: "Employees Assessed", value: "682", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+8% vs last month" } },
  { id: "critical-skill-gaps", label: "Critical Skill Gaps", value: "56", icon: "AlertTriangle", iconTone: "danger", trend: { direction: "up", label: "+18% vs last month" } },
  { id: "avg-competency-score", label: "Avg Competency Score", value: "4.1 / 5", icon: "Star", iconTone: "warning", trend: { direction: "up", label: "+0.3 vs last month" } },
  { id: "role-readiness", label: "Role Readiness", value: "78%", icon: "Target", iconTone: "success", trend: { direction: "up", label: "+6% vs last month" } },
  { id: "high-priority-development-areas", label: "High Priority Development Areas", value: "12", icon: "BarChart2", iconTone: "info", trend: { direction: "up", label: "+33% vs last month" } },
];

export const competencyMatrix: CompetencyRow[] = [
  { id: "1", department: "Product & Engineering", levels: ["Intermediate", "Intermediate", "Advanced", "Advanced", "Advanced"], avgScore: 4.3 },
  { id: "2", department: "Sales & Business Dev.", levels: ["Intermediate", "Advanced", "Intermediate", "Intermediate", "Advanced"], avgScore: 4.1 },
  { id: "3", department: "Marketing", levels: ["Intermediate", "Advanced", "Intermediate", "Intermediate", "Advanced"], avgScore: 4.0 },
  { id: "4", department: "Human Resources", levels: ["Advanced", "Advanced", "Beginner", "Intermediate", "Intermediate"], avgScore: 3.8 },
  { id: "5", department: "Finance & Accounting", levels: ["Intermediate", "Intermediate", "Intermediate", "Advanced", "Intermediate"], avgScore: 4.0 },
  { id: "6", department: "Customer Support", levels: ["Beginner", "Advanced", "Intermediate", "Intermediate", "Advanced"], avgScore: 3.9 },
  { id: "7", department: "Operations", levels: ["Intermediate", "Intermediate", "Intermediate", "Advanced", "Advanced"], avgScore: 4.1 },
  { id: "8", department: "Executive Leadership", levels: ["Advanced", "Advanced", "Intermediate", "Advanced", "Advanced"], avgScore: 4.5 },
];

export const skillDistribution: LegendDatum[] = [
  { id: "advanced", label: "Advanced", value: 56, percent: 38, color: "#3b82f6" },
  { id: "intermediate", label: "Intermediate", value: 50, percent: 34, color: "#22c55e" },
  { id: "beginner", label: "Beginner", value: 27, percent: 18, color: "#f59e0b" },
  { id: "not-assessed", label: "Not Assessed", value: 15, percent: 10, color: "#ef4444" },
];

export const recentCompetencyUpdates: FeedItem[] = [
  { id: "cu-1", title: "Sarah Ahmed completed Advanced Leadership assessment", meta: "2 hours ago", icon: CheckCircle2, iconTone: "success" },
  { id: "cu-2", title: "David Wilson improved Technical Skills from Intermediate to Advanced", meta: "5 hours ago", icon: TrendingUp, iconTone: "success" },
  { id: "cu-3", title: "Priya Sharma completed Data Analysis certification", meta: "Jan 28, 2025", icon: Award, iconTone: "info" },
  { id: "cu-4", title: "Michael Chen updated Communication skill level", meta: "Jan 27, 2025", icon: BarChart2, iconTone: "info" },
  { id: "cu-5", title: "Ayesha Khan started Strategic Planning learning path", meta: "Jan 26, 2025", icon: Map, iconTone: "neutral" },
];

export interface SkillGap {
  rank: number;
  skill: string;
  department: string;
  affected: number;
  urgency: "High" | "Medium";
}

export const topSkillGaps: SkillGap[] = [
  { rank: 1, skill: "Data Analysis", department: "Marketing", affected: 42, urgency: "High" },
  { rank: 2, skill: "Strategic Planning", department: "Operations", affected: 38, urgency: "High" },
  { rank: 3, skill: "Cloud Architecture", department: "Engineering", affected: 35, urgency: "High" },
  { rank: 4, skill: "People Management", department: "Customer Support", affected: 28, urgency: "Medium" },
  { rank: 5, skill: "Cybersecurity", department: "Finance", affected: 26, urgency: "Medium" },
  { rank: 6, skill: "Project Management", department: "Marketing", affected: 24, urgency: "Medium" },
];

export const developmentPriorityAreas: RankedProgressItem[] = [
  { rank: 1, label: "Data & Analytics", percent: 62 },
  { rank: 2, label: "Leadership & Management", percent: 48 },
  { rank: 3, label: "Cloud & Infrastructure", percent: 45 },
  { rank: 4, label: "Strategic Planning", percent: 40 },
  { rank: 5, label: "Digital Marketing", percent: 38 },
];

export const competencyTrendLabels = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];

const competencyScores = [3.2, 3.4, 3.6, 3.8, 3.9, 4.1];
export const competencyTrendSeries: LineSeries[] = [
  {
    id: "role-readiness",
    label: "Role Readiness (%)",
    color: "#22c55e",
    values: [58, 64, 68, 72, 75, 78],
    showValues: true,
  },
  {
    id: "avg-competency-score",
    label: "Avg Competency Score",
    color: "#3b82f6",
    // Plotted on the shared 0–100 axis (score * 20) but labeled with the real 0–5 score.
    values: competencyScores.map((s) => s * 20),
    showValues: true,
    displayLabels: competencyScores.map((s) => s.toFixed(1)),
  },
];

export const skillsQuickActions: QuickAction[] = [
  { id: "sqa-1", title: "Run Skill Assessment", subtitle: "Assess employee skills at scale", icon: ClipboardCheck, tone: "info" },
  { id: "sqa-2", title: "Assign Learning Path", subtitle: "Recommend courses for skill gaps", icon: UserCheck2, tone: "success" },
  { id: "sqa-3", title: "Export Skill Report", subtitle: "Download detailed skill analytics", icon: Download, tone: "warning" },
  { id: "sqa-4", title: "View Competency Map", subtitle: "Explore skills across roles", icon: Target, tone: "neutral" },
];
