import { UserPlus, CheckCircle2, Upload, BarChart3 } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";
import type { LineSeries } from "@/components/charts/MultiLineChart";
import type { RankedTableRow } from "@/components/tables/RankedTableCard";

export type EnrollmentStatus = "In Progress" | "Completed" | "Active" | "Pending Approval" | "Waitlisted" | "Dropped";

export interface Enrollment {
  id: string;
  learner: string;
  course: string;
  department: string;
  source: string;
  enrollmentDate: string;
  progress: number;
  status: EnrollmentStatus;
}

export const enrollmentStatusTone: Record<EnrollmentStatus, StatusTone> = {
  "In Progress": "info",
  Completed: "success",
  Active: "success",
  "Pending Approval": "warning",
  Waitlisted: "neutral",
  Dropped: "danger",
};

export const enrollmentStats: StatCardData[] = [
  { id: "total-enrollments", label: "Total Enrollments", value: "1,284", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+12% vs last month" } },
  { id: "active-learners", label: "Active Learners", value: "892", icon: "UserCheck", iconTone: "info", trend: { direction: "up", label: "+8% vs last month" } },
  { id: "pending-approvals", label: "Pending Approvals", value: "48", icon: "Clock", iconTone: "danger", trend: { direction: "up", label: "+20% vs last month" } },
  { id: "auto-assignments", label: "Auto-Assignments", value: "310", icon: "Send", iconTone: "info", trend: { direction: "up", label: "+15% vs last month" } },
  { id: "completion-rate", label: "Completion Rate", value: "76%", icon: "Target", iconTone: "success", trend: { direction: "up", label: "+6% vs last month" } },
  { id: "withdrawn-dropped", label: "Withdrawn / Dropped", value: "34", icon: "XCircle", iconTone: "danger", trend: { direction: "down", label: "-18% vs last month" } },
];

export const enrollments: Enrollment[] = [
  { id: "1", learner: "Sarah Ahmed", course: "Strategic Leadership", department: "Operations", source: "Manager Assignment", enrollmentDate: "Jan 22, 2025", progress: 80, status: "In Progress" },
  { id: "2", learner: "David Wilson", course: "Data Analytics Essentials", department: "Marketing", source: "Learning Plan", enrollmentDate: "Jan 20, 2025", progress: 100, status: "Completed" },
  { id: "3", learner: "Priya Sharma", course: "Cloud Architecture", department: "IT", source: "Self Enrollment", enrollmentDate: "Jan 18, 2025", progress: 45, status: "Active" },
  { id: "4", learner: "Michael Chen", course: "Project Management", department: "Finance", source: "HR Assignment", enrollmentDate: "Jan 16, 2025", progress: 20, status: "Pending Approval" },
  { id: "5", learner: "Ayesha Khan", course: "Digital Marketing", department: "Marketing", source: "Manager Assignment", enrollmentDate: "Jan 15, 2025", progress: 60, status: "In Progress" },
  { id: "6", learner: "James Lee", course: "Cybersecurity Basics", department: "IT", source: "Compliance Requirement", enrollmentDate: "Jan 14, 2025", progress: 0, status: "Waitlisted" },
  { id: "7", learner: "Fatima Ali", course: "Customer Experience", department: "Customer Support", source: "Self Enrollment", enrollmentDate: "Jan 12, 2025", progress: 100, status: "Completed" },
  { id: "8", learner: "Robert Kim", course: "Financial Planning", department: "Finance", source: "Learning Plan", enrollmentDate: "Jan 10, 2025", progress: 35, status: "Active" },
  { id: "9", learner: "Maria Garcia", course: "People Management", department: "Human Resources", source: "Manager Assignment", enrollmentDate: "Jan 08, 2025", progress: 0, status: "Dropped" },
  { id: "10", learner: "Daniel Park", course: "AI for Business", department: "Strategy", source: "Self Enrollment", enrollmentDate: "Jan 05, 2025", progress: 75, status: "In Progress" },
];

export const enrollmentStatusDistribution: LegendDatum[] = [
  { id: "completed", label: "Completed", value: 339, percent: 26, color: "#22c55e" },
  { id: "in-progress", label: "In Progress", value: 463, percent: 36, color: "#3b82f6" },
  { id: "pending-approval", label: "Pending Approval", value: 48, percent: 4, color: "#f59e0b" },
  { id: "waitlisted", label: "Waitlisted", value: 77, percent: 6, color: "#8b5cf6" },
  { id: "active-not-started", label: "Active (Not Started)", value: 323, percent: 25, color: "#0ea5e9" },
  { id: "dropped-withdrawn", label: "Dropped / Withdrawn", value: 34, percent: 3, color: "#ef4444" },
];

export const recentEnrollmentUpdates: FeedItem[] = [
  { id: "eu-1", avatarName: "Sarah Ahmed", title: "Sarah Ahmed enrollment approved", subtitle: "for Strategic Leadership", meta: "2 hours ago" },
  { id: "eu-2", avatarName: "Michael Chen", title: "Michael Chen requested enrollment", subtitle: "for Project Management", meta: "4 hours ago" },
  { id: "eu-3", avatarName: "James Lee", title: "James Lee was waitlisted", subtitle: "for Cybersecurity Basics", meta: "6 hours ago" },
  { id: "eu-4", avatarName: "Ayesha Khan", title: "Ayesha Khan completed", subtitle: "Digital Marketing", meta: "8 hours ago" },
  { id: "eu-5", avatarName: "Fatima Ali", title: "Fatima Ali enrolled", subtitle: "in Customer Experience", meta: "1 day ago" },
];

export interface PendingEnrollmentRequest {
  id: string;
  learner: string;
  course: string;
  department: string;
  requestedOn: string;
}

export const pendingEnrollmentRequests: PendingEnrollmentRequest[] = [
  { id: "1", learner: "Michael Chen", course: "Project Management", department: "Finance", requestedOn: "Jan 16, 2025" },
  { id: "2", learner: "Lisa Wong", course: "Data Analytics", department: "Operations", requestedOn: "Jan 15, 2025" },
  { id: "3", learner: "Ahmed Raza", course: "AI for Business", department: "Strategy", requestedOn: "Jan 15, 2025" },
  { id: "4", learner: "Sophie Martin", course: "People Management", department: "HR", requestedOn: "Jan 14, 2025" },
  { id: "5", learner: "Kenji Tanaka", course: "Cloud Architecture", department: "IT", requestedOn: "Jan 14, 2025" },
];

export const enrollmentTrendLabels = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];
export const enrollmentTrendSeries: LineSeries[] = [
  { id: "new-enrollments", label: "New Enrollments", color: "#3b82f6", values: [120, 150, 180, 200, 195, 210], showValues: true },
  { id: "completions", label: "Completions", color: "#22c55e", values: [80, 100, 120, 140, 150, 160], showValues: true },
];

export const topAssignedCourses: RankedTableRow[] = [
  { rank: 1, label: "Data Analytics Essentials", value: "186" },
  { rank: 2, label: "Project Management", value: "142" },
  { rank: 3, label: "Strategic Leadership", value: "128" },
  { rank: 4, label: "Cybersecurity Basics", value: "116" },
  { rank: 5, label: "People Management", value: "102" },
];

export const enrollmentQuickActions: QuickAction[] = [
  { id: "eqa-1", title: "Assign Course", subtitle: "Assign to individuals or groups", icon: UserPlus, tone: "info" },
  { id: "eqa-2", title: "Approve Requests", subtitle: "Review and approve pending enrollments", icon: CheckCircle2, tone: "success" },
  { id: "eqa-3", title: "Bulk Import", subtitle: "Import enrollments via CSV file", icon: Upload, tone: "warning" },
  { id: "eqa-4", title: "View Enrollment Report", subtitle: "Detailed analytics and insights", icon: BarChart3, tone: "neutral" },
];
