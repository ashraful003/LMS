import { TrendingUp, Lightbulb, AlertTriangle, Target } from "lucide-react";
import type { StatusTone, LegendDatum } from "@/lib/types";
import type { RankedProgressItem } from "@/components/cards/RankedProgressCard";

export const globalReportsStats = {
  totalReports: { value: "1,842", helperText: "+18%", note: "All time" },
  activeOrgsReporting: { value: "326", helperText: "+12%", note: "of 412 total orgs" },
  avgCompletionRate: { value: "68%", helperText: "+6%", note: "Platform wide" },
  monthlyLearnerGrowth: { value: "12,480", helperText: "+22%", note: "New learners this month" },
  certificatesIssued: { value: "54,230", helperText: "+28%", note: "All time" },
  engagementScore: { value: "8.6 / 10", helperText: "+0.4", note: "Platform average" },
};

export const dateRangeOptions = ["Oct 1, 2024 - Oct 31, 2024", "Last 30 days", "Last 90 days", "This Year"];
export const organizationGroupOptions = ["All Organizations", "Enterprise", "Business", "Professional", "Starter"];
export const industryOptions = ["All Industries", "Technology", "Healthcare", "Manufacturing", "Education", "Finance", "Retail"];
export const reportTypeOptions = ["All Report Types", "Growth", "Engagement", "Completion", "Certificates"];

export const platformGrowthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
export const platformGrowthValues = [6800, 8200, 8600, 9400, 8900, 9800, 10200, 11400, 15800, 17200];
export const platformGrowthSummary = { value: "12,480", trend: "+22% this month" };

export const learnerEngagementLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
export const learnerEngagementValues = [8600, 9400, 10200, 11400, 12600, 13400, 14200, 14800, 15600, 16420];
export const learnerEngagementSummary = { value: "16,420", trend: "+18% vs last month" };

export const courseCompletionByOrg: RankedProgressItem[] = [
  { rank: 1, label: "Acme Corp", percent: 92 },
  { rank: 2, label: "GlobalTech", percent: 78 },
  { rank: 3, label: "NextStep Ltd.", percent: 68 },
  { rank: 4, label: "BrightLearn", percent: 61 },
  { rank: 5, label: "CareWell Health", percent: 52 },
];

export const certificatesByMonthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];
export const certificatesByMonthValues = [2600, 3000, 3200, 3600, 3800, 4200, 4600, 5000, 5000, 5420];
export const certificatesByMonthSummary = { value: "5,420", trend: "+28% this month" };

export const topIndustriesByAdoption: LegendDatum[] = [
  { id: "healthcare", label: "Healthcare", value: 11950, percent: 28, color: "#3b82f6" },
  { id: "technology", label: "Technology", value: 9390, percent: 22, color: "#ef4444" },
  { id: "education", label: "Education", value: 7682, percent: 18, color: "#f97316" },
  { id: "manufacturing", label: "Manufacturing", value: 5122, percent: 12, color: "#f59e0b" },
  { id: "finance", label: "Finance", value: 3414, percent: 8, color: "#22c55e" },
  { id: "retail", label: "Retail", value: 2988, percent: 7, color: "#8b5cf6" },
  { id: "other", label: "Other", value: 2134, percent: 5, color: "#94a3b8" },
];

export interface KeyInsight {
  id: string;
  icon: typeof TrendingUp;
  tone: StatusTone;
  title: string;
  description: string;
}

export const keyInsights: KeyInsight[] = [
  { id: "1", icon: TrendingUp, tone: "success", title: "Highest Growth Organization", description: "NextStep Ltd. grew by 42% in active learners." },
  { id: "2", icon: Lightbulb, tone: "warning", title: "Completion Rate Improvement", description: "Overall completion rate increased by 6% this month." },
  { id: "3", icon: AlertTriangle, tone: "danger", title: "Underperforming Areas", description: "Retail industry shows 23% lower engagement." },
  { id: "4", icon: Target, tone: "neutral", title: "Recommended Action", description: "Consider targeted learning campaigns for Retail and Manufacturing organizations." },
];

export interface TopPerformingOrg {
  rank: number;
  code: string;
  name: string;
  activeLearners: number;
  completionRate: number;
  engagement: number;
  certificates: number;
  trend: string;
}

export const topPerformingOrganizations: TopPerformingOrg[] = [
  { rank: 1, code: "A", name: "Acme Corp", activeLearners: 4820, completionRate: 92, engagement: 9.4, certificates: 8320, trend: "+12%" },
  { rank: 2, code: "G", name: "GlobalTech", activeLearners: 3610, completionRate: 78, engagement: 8.6, certificates: 6542, trend: "+8%" },
  { rank: 3, code: "N", name: "NextStep Ltd.", activeLearners: 3420, completionRate: 68, engagement: 8.1, certificates: 4230, trend: "+42%" },
  { rank: 4, code: "B", name: "BrightLearn", activeLearners: 2980, completionRate: 61, engagement: 7.8, certificates: 3912, trend: "+18%" },
  { rank: 5, code: "C", name: "CareWell Health", activeLearners: 2450, completionRate: 52, engagement: 7.1, certificates: 2845, trend: "+6%" },
];

export type ScheduledReportStatus = "Active" | "Scheduled";
export const scheduledReportStatusTone: Record<ScheduledReportStatus, StatusTone> = {
  Active: "success",
  Scheduled: "info",
};

export interface ScheduledReportRow {
  id: string;
  name: string;
  frequency: string;
  recipients: string;
  nextRun: string;
  status: ScheduledReportStatus;
}

export const globalScheduledReports: ScheduledReportRow[] = [
  { id: "1", name: "Monthly Platform Summary", frequency: "Monthly", recipients: "12 recipients", nextRun: "Nov 1, 2024", status: "Active" },
  { id: "2", name: "Organization Performance", frequency: "Weekly", recipients: "8 recipients", nextRun: "Oct 28, 2024", status: "Active" },
  { id: "3", name: "Learner Engagement Report", frequency: "Weekly", recipients: "10 recipients", nextRun: "Oct 28, 2024", status: "Active" },
  { id: "4", name: "Course Completion Report", frequency: "Monthly", recipients: "6 recipients", nextRun: "Nov 1, 2024", status: "Active" },
  { id: "5", name: "Industry Benchmark Report", frequency: "Quarterly", recipients: "5 recipients", nextRun: "Jan 1, 2025", status: "Scheduled" },
  { id: "6", name: "Executive Summary", frequency: "Monthly", recipients: "4 recipients", nextRun: "Nov 1, 2024", status: "Active" },
];

export type ReportActivityType = "Generated" | "Scheduled" | "Export";
export type ReportActivityStatus = "Completed";
export const reportActivityStatusTone: Record<ReportActivityStatus, StatusTone> = {
  Completed: "success",
};

export interface ReportActivityRow {
  id: string;
  dateTime: string;
  reportName: string;
  type: ReportActivityType;
  status: ReportActivityStatus;
}

export const recentReportActivity: ReportActivityRow[] = [
  { id: "1", dateTime: "Oct 31, 2024 11:24 AM", reportName: "Platform Summary", type: "Generated", status: "Completed" },
  { id: "2", dateTime: "Oct 31, 2024 09:18 AM", reportName: "Org Performance", type: "Scheduled", status: "Completed" },
  { id: "3", dateTime: "Oct 30, 2024 04:32 PM", reportName: "Learner Export", type: "Export", status: "Completed" },
  { id: "4", dateTime: "Oct 30, 2024 10:14 AM", reportName: "Course Analytics", type: "Generated", status: "Completed" },
  { id: "5", dateTime: "Oct 29, 2024 02:41 PM", reportName: "User Engagement", type: "Export", status: "Completed" },
];
