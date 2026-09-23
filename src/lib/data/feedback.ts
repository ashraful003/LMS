import { FileText, Star, Smile, Frown, FilePlus2, ClipboardList, Download, Lightbulb } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";
import type { StarRatedRow } from "@/components/tables/StarRatedTableCard";
import type { LineSeries } from "@/components/charts/MultiLineChart";

export type SurveyStatus = "Active" | "Closing Soon" | "Draft" | "Completed";

export interface FeedbackSurvey {
  id: string;
  name: string;
  audience: string;
  type: string;
  responses: number;
  avgScore: number;
  status: SurveyStatus;
  dueDate: string;
}

export const surveyStatusTone: Record<SurveyStatus, StatusTone> = {
  Active: "success",
  "Closing Soon": "warning",
  Draft: "neutral",
  Completed: "info",
};

export const feedbackStats: StatCardData[] = [
  { id: "total-feedback-responses", label: "Total Feedback Responses", value: "2,468", icon: "MessageCircle", iconTone: "info", trend: { direction: "up", label: "+12% vs last month" } },
  { id: "active-surveys", label: "Active Surveys", value: "8", icon: "ClipboardList", iconTone: "success", helperText: "3 ongoing surveys" },
  { id: "average-course-rating", label: "Average Course Rating", value: "4.3 / 5", icon: "Star", iconTone: "warning", trend: { direction: "up", label: "+0.2 vs last month" } },
  { id: "trainer-satisfaction", label: "Trainer Satisfaction", value: "4.5 / 5", icon: "Users", iconTone: "neutral", trend: { direction: "up", label: "+0.3 vs last month" } },
  { id: "pending-reviews", label: "Pending Reviews", value: "124", icon: "Clock", iconTone: "danger", trend: { direction: "up", label: "+8% vs last month" } },
  { id: "response-rate", label: "Response Rate", value: "78%", icon: "CheckCircle2", iconTone: "success", trend: { direction: "up", label: "+6% vs last month" } },
];

export const feedbackSurveys: FeedbackSurvey[] = [
  { id: "1", name: "Post-Training Evaluation", audience: "All Employees", type: "Training Feedback", responses: 420, avgScore: 4.4, status: "Active", dueDate: "Jan 31, 2025" },
  { id: "2", name: "Trainer Effectiveness Survey", audience: "All Employees", type: "Trainer Review", responses: 310, avgScore: 4.6, status: "Active", dueDate: "Feb 15, 2025" },
  { id: "3", name: "Course Satisfaction Review", audience: "All Employees", type: "Course Feedback", responses: 528, avgScore: 4.2, status: "Active", dueDate: "Feb 28, 2025" },
  { id: "4", name: "Leadership Program Feedback", audience: "Managers", type: "Program Evaluation", responses: 216, avgScore: 4.5, status: "Closing Soon", dueDate: "Mar 15, 2025" },
  { id: "5", name: "Safety Training Pulse Survey", audience: "All Employees", type: "Pulse Survey", responses: 378, avgScore: 4.1, status: "Active", dueDate: "Mar 31, 2025" },
  { id: "6", name: "Diversity & Inclusion Feedback", audience: "All Employees", type: "Program Evaluation", responses: 192, avgScore: 4.3, status: "Draft", dueDate: "Apr 15, 2025" },
  { id: "7", name: "Learning Platform Experience", audience: "All Employees", type: "Platform Feedback", responses: 264, avgScore: 4.0, status: "Active", dueDate: "Apr 30, 2025" },
  { id: "8", name: "Compliance Training Feedback", audience: "All Employees", type: "Training Feedback", responses: 160, avgScore: 4.3, status: "Completed", dueDate: "Jan 20, 2025" },
];

export const feedbackTypeDistribution: LegendDatum[] = [
  { id: "course-feedback", label: "Course Feedback", value: 938, percent: 38, color: "#3b82f6" },
  { id: "trainer-review", label: "Trainer Review", value: 593, percent: 24, color: "#22c55e" },
  { id: "program-evaluation", label: "Program Evaluation", value: 444, percent: 18, color: "#f59e0b" },
  { id: "general-feedback", label: "General Feedback", value: 296, percent: 12, color: "#8b5cf6" },
  { id: "pulse-survey", label: "Pulse Survey", value: 197, percent: 8, color: "#ef4444" },
];

export const recentFeedbackUpdates: FeedItem[] = [
  { id: "fu-1", title: "New course rating received for Workplace Safety", meta: "1 hour ago", icon: Smile, iconTone: "success" },
  { id: "fu-2", title: "Trainer review submitted for John Smith", meta: "3 hours ago", icon: Star, iconTone: "warning" },
  { id: "fu-3", title: "42 new responses for Post-Training Evaluation", meta: "Jan 28, 2025 10:24 AM", icon: FileText, iconTone: "info" },
  { id: "fu-4", title: "Average rating increased to 4.4 for Data Privacy", meta: "Jan 27, 2025 04:15 PM", icon: Smile, iconTone: "success" },
  { id: "fu-5", title: "New feedback on Leadership Program", meta: "Jan 26, 2025 11:08 AM", icon: Frown, iconTone: "warning" },
];

export const topRatedCourses: StarRatedRow[] = [
  { rank: 1, name: "Leadership Essentials", rating: 4.8, responses: 320 },
  { rank: 2, name: "Data Privacy & Protection", rating: 4.6, responses: 298 },
  { rank: 3, name: "Diversity & Inclusion", rating: 4.5, responses: 256 },
  { rank: 4, name: "Effective Communication", rating: 4.4, responses: 312 },
  { rank: 5, name: "Workplace Safety", rating: 4.3, responses: 410 },
];

export const trainerFeedbackSummary: StarRatedRow[] = [
  { rank: 1, name: "Sarah Ahmed", rating: 4.8, responses: 284 },
  { rank: 2, name: "Michael Chen", rating: 4.6, responses: 256 },
  { rank: 3, name: "Priya Sharma", rating: 4.5, responses: 231 },
  { rank: 4, name: "David Wilson", rating: 4.4, responses: 198 },
  { rank: 5, name: "Ayesha Khan", rating: 4.3, responses: 176 },
];

export const responseTrendLabels = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];
export const responseTrendBars = [{ id: "responses", label: "Responses", color: "#3b82f6", values: [180, 240, 320, 410, 385, 468] }];
export const responseTrendLine: LineSeries = { id: "response-rate", label: "Response Rate", color: "#22c55e", values: [62, 67, 71, 76, 78, 82], showValues: true };

export const feedbackQuickActions: QuickAction[] = [
  { id: "fqa-1", title: "Create Survey", subtitle: "Build and launch a new survey", icon: FilePlus2, tone: "info" },
  { id: "fqa-2", title: "Review Responses", subtitle: "Analyze feedback and insights", icon: ClipboardList, tone: "success" },
  { id: "fqa-3", title: "Export Feedback Report", subtitle: "Download detailed report", icon: Download, tone: "warning" },
  { id: "fqa-4", title: "Improve Course Content", subtitle: "Act on feedback and make changes", icon: Lightbulb, tone: "neutral" },
];
