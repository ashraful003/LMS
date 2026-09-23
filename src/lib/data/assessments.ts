import { FilePlus2, UserCheck2, ClipboardList, BarChart3, HelpCircle, FileEdit, ListChecks } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { RankedProgressItem } from "@/components/cards/RankedProgressCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";
import type { LineSeries } from "@/components/charts/MultiLineChart";

export type AssessmentType = "Quiz" | "Assignment" | "Final Exam" | "Practical Test" | "Survey";

export interface Assessment {
  id: string;
  name: string;
  type: AssessmentType;
  course: string;
  attempts: number;
  passRate: number | null;
  status: string;
  statusTone: StatusTone;
  dueDate: string;
}

export const assessmentStats: StatCardData[] = [
  { id: "total-assessments", label: "Total Assessments", value: "128", icon: "ListChecks", iconTone: "info", trend: { direction: "up", label: "+18% from last month" } },
  { id: "active-assessments", label: "Active Assessments", value: "92", icon: "PlayCircle", iconTone: "success", trend: { direction: "up", label: "+12% " }, helperText: "currently active" },
  { id: "completed-attempts", label: "Completed Attempts", value: "4,320", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+28% " }, helperText: "across all assessments" },
  { id: "average-pass-rate", label: "Average Pass Rate", value: "78%", icon: "Target", iconTone: "warning", trend: { direction: "up", label: "+6% " }, helperText: "across all assessments" },
  { id: "pending-reviews", label: "Pending Reviews", value: "48", icon: "ClipboardList", iconTone: "neutral", trend: { direction: "up", label: "+20% " }, helperText: "require evaluation" },
  { id: "overdue-assessments", label: "Overdue Assessments", value: "12", icon: "Clock", iconTone: "danger", trend: { direction: "up", label: "+33% " }, helperText: "past due date" },
];

const typeIconMap: Record<AssessmentType, { icon: typeof FilePlus2; tone: StatusTone }> = {
  Quiz: { icon: HelpCircle, tone: "info" },
  Assignment: { icon: FileEdit, tone: "neutral" },
  "Final Exam": { icon: FilePlus2, tone: "warning" },
  "Practical Test": { icon: ListChecks, tone: "success" },
  Survey: { icon: ClipboardList, tone: "danger" },
};

export const assessmentTypeIconMap = typeIconMap;

export const assessments: Assessment[] = [
  { id: "1", name: "Workplace Safety Quiz", type: "Quiz", course: "Workplace Safety", attempts: 420, passRate: 92, status: "Active", statusTone: "success", dueDate: "Jan 30, 2025" },
  { id: "2", name: "Leadership Reflection", type: "Assignment", course: "Leadership Essentials", attempts: 185, passRate: 76, status: "Active", statusTone: "success", dueDate: "Feb 5, 2025" },
  { id: "3", name: "Data Privacy Final Exam", type: "Final Exam", course: "Data Privacy & Protection", attempts: 320, passRate: 68, status: "Scheduled", statusTone: "info" , dueDate: "Feb 12, 2025" },
  { id: "4", name: "Cybersecurity Practical Test", type: "Practical Test", course: "Cybersecurity Awareness", attempts: 210, passRate: 84, status: "Active", statusTone: "success", dueDate: "Jan 28, 2025" },
  { id: "5", name: "Diversity & Inclusion Survey", type: "Survey", course: "Diversity & Inclusion", attempts: 512, passRate: null, status: "Closed", statusTone: "neutral", dueDate: "Jan 20, 2025" },
  { id: "6", name: "Customer Service Assessment", type: "Quiz", course: "Customer Service Mastery", attempts: 298, passRate: 79, status: "Review Needed", statusTone: "warning", dueDate: "Feb 3, 2025" },
  { id: "7", name: "Product Management Exam", type: "Final Exam", course: "Agile Project Management", attempts: 160, passRate: 62, status: "Draft", statusTone: "neutral", dueDate: "Feb 15, 2025" },
  { id: "8", name: "Change Management Quiz", type: "Quiz", course: "Change Management", attempts: 415, passRate: 88, status: "Active", statusTone: "success", dueDate: "Jan 25, 2025" },
];

export const assessmentTypeDistribution: LegendDatum[] = [
  { id: "quiz", label: "Quiz", value: 42, percent: 33, color: "#f59e0b" },
  { id: "assignment", label: "Assignment", value: 28, percent: 22, color: "#3b82f6" },
  { id: "exam", label: "Exam", value: 24, percent: 19, color: "#8b5cf6" },
  { id: "practical", label: "Practical", value: 20, percent: 16, color: "#22c55e" },
  { id: "survey", label: "Survey", value: 14, percent: 11, color: "#f97316" },
];

export const recentAssessmentUpdates: FeedItem[] = [
  { id: "au-1", avatarName: "Dr. Arif Hossain", title: "Dr. Arif Hossain", subtitle: "Updated passing criteria for Data Privacy Final Exam", meta: "2 hours ago", icon: FileEdit, iconTone: "info" },
  { id: "au-2", avatarName: "Sarah Khan", title: "Sarah Khan", subtitle: "Added new question set to Leadership Reflection", meta: "5 hours ago", icon: FilePlus2, iconTone: "success" },
  { id: "au-3", avatarName: "Nusrat Jahan", title: "Nusrat Jahan", subtitle: "Marked 32 submissions for review (Customer Service Assessment)", meta: "1 day ago", icon: ClipboardList, iconTone: "warning" },
  { id: "au-4", avatarName: "Tariq Ahmed", title: "Tariq Ahmed", subtitle: "Published Change Management Quiz", meta: "2 days ago", icon: UserCheck2, iconTone: "info" },
  { id: "au-5", avatarName: "Robert Chen", title: "Robert Chen", subtitle: "Closed Diversity & Inclusion Survey", meta: "3 days ago", icon: ListChecks, iconTone: "neutral" },
];

export interface UpcomingDeadline {
  month: string;
  day: string;
  assessment: string;
  course: string;
  assignedTo: string;
}

export const upcomingDeadlines: UpcomingDeadline[] = [
  { month: "JAN", day: "28", assessment: "Cybersecurity Practical Test", course: "Cybersecurity Awareness", assignedTo: "All Employees" },
  { month: "JAN", day: "30", assessment: "Workplace Safety Quiz", course: "Workplace Safety", assignedTo: "Operations Team" },
  { month: "FEB", day: "03", assessment: "Customer Service Assessment", course: "Customer Service Mastery", assignedTo: "Customer Support" },
  { month: "FEB", day: "05", assessment: "Leadership Reflection", course: "Leadership Essentials", assignedTo: "Team Leaders" },
  { month: "FEB", day: "12", assessment: "Data Privacy Final Exam", course: "Data Privacy & Protection", assignedTo: "All Employees" },
];

export const passRateTrendLabels = ["Aug 24", "Sep 24", "Oct 24", "Nov 24", "Dec 24", "Jan 25"];

export const passRateTrendSeries: LineSeries[] = [
  { id: "pass-rate", label: "Overall Pass Rate", color: "#3b82f6", values: [45, 55, 62, 68, 72, 78] },
  { id: "target", label: "Target Rate", color: "#94a3b8", dashed: true, values: [70, 70, 72, 75, 75, 78] },
];

export const topPerformingAssessments: RankedProgressItem[] = [
  { rank: 1, label: "Workplace Safety Quiz", percent: 92 },
  { rank: 2, label: "Change Management Quiz", percent: 88 },
  { rank: 3, label: "Cybersecurity Practical Test", percent: 84 },
  { rank: 4, label: "Customer Service Assessment", percent: 79 },
  { rank: 5, label: "Leadership Reflection", percent: 76 },
];

export const assessmentQuickActions: QuickAction[] = [
  { id: "aqa-1", title: "Create Assessment", subtitle: "Build quiz, test or assignment", icon: FilePlus2, tone: "info" },
  { id: "aqa-2", title: "Assign Reviewers", subtitle: "Add evaluators or approvers", icon: UserCheck2, tone: "success" },
  { id: "aqa-3", title: "Manage Submissions", subtitle: "View and grade attempts", icon: ClipboardList, tone: "warning" },
  { id: "aqa-4", title: "View Assessment Reports", subtitle: "Analyze results and trends", icon: BarChart3, tone: "neutral" },
];
