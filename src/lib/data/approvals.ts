import {
  GraduationCap,
  Wallet,
  UserPlus,
  ClipboardList,
  Award,
  FileWarning,
  ShieldAlert,
  MoreHorizontal,
  CheckCircle2,
  XCircle,
  Send,
  FileEdit,
  CheckSquare,
  Layers,
  FileText,
  Download,
} from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export type RequestType =
  | "Course Enrollment"
  | "External Training Budget"
  | "Trainer Onboarding"
  | "Learning Plan Assignment"
  | "Certificate Issuance"
  | "Assessment Exception"
  | "Compliance Extension"
  | "Other Request";

export const requestTypeIcon: Record<RequestType, typeof GraduationCap> = {
  "Course Enrollment": GraduationCap,
  "External Training Budget": Wallet,
  "Trainer Onboarding": UserPlus,
  "Learning Plan Assignment": ClipboardList,
  "Certificate Issuance": Award,
  "Assessment Exception": FileWarning,
  "Compliance Extension": ShieldAlert,
  "Other Request": MoreHorizontal,
};

export type ApprovalPriority = "High" | "Medium" | "Low";
export type ApprovalStatus = "Pending" | "Approved" | "Under Review" | "Rejected";

export const priorityTone: Record<ApprovalPriority, StatusTone> = {
  High: "danger",
  Medium: "warning",
  Low: "success",
};

export const approvalStatusTone: Record<ApprovalStatus, StatusTone> = {
  Pending: "warning",
  Approved: "success",
  "Under Review": "info",
  Rejected: "danger",
};

export interface ApprovalRequest {
  id: string;
  title: string;
  type: RequestType;
  requestedBy: string;
  department: string;
  submittedDate: string;
  priority: ApprovalPriority;
  status: ApprovalStatus;
}

export const approvalStats: StatCardData[] = [
  { id: "total-pending-approvals", label: "Total Pending Approvals", value: "24", icon: "FileText", iconTone: "info", trend: { direction: "up", label: "+20% vs last week" } },
  { id: "urgent-requests", label: "Urgent Requests", value: "6", icon: "Siren", iconTone: "danger", trend: { direction: "up", label: "+50% vs last week" } },
  { id: "approved-this-week", label: "Approved This Week", value: "38", icon: "CheckCircle2", iconTone: "success", trend: { direction: "up", label: "+27% vs last week" } },
  { id: "rejected-this-week", label: "Rejected This Week", value: "5", icon: "XCircle", iconTone: "danger", trend: { direction: "down", label: "-17% vs last week" } },
  { id: "avg-review-time", label: "Avg Review Time", value: "1.6 days", icon: "Clock", iconTone: "info", trend: { direction: "down", label: "-32% vs last week" } },
  { id: "sla-compliance", label: "SLA Compliance", value: "94%", icon: "Target", iconTone: "info", trend: { direction: "up", label: "+6% vs last month" } },
];

export const approvalRequests: ApprovalRequest[] = [
  { id: "1", title: "Advanced Data Analytics enrollment request", type: "Course Enrollment", requestedBy: "Sarah Ahmed", department: "Marketing", submittedDate: "Jan 28, 2025", priority: "High", status: "Pending" },
  { id: "2", title: "External Training Budget for AWS Certification", type: "External Training Budget", requestedBy: "Michael Chen", department: "IT & Product", submittedDate: "Jan 27, 2025", priority: "High", status: "Pending" },
  { id: "3", title: "New Trainer Onboarding (Dr. Emily Carter)", type: "Trainer Onboarding", requestedBy: "Priya Sharma", department: "HR", submittedDate: "Jan 26, 2025", priority: "Medium", status: "Approved" },
  { id: "4", title: "Assign Leadership Plan to John Rahman", type: "Learning Plan Assignment", requestedBy: "Ayesha Khan", department: "Operations", submittedDate: "Jan 25, 2025", priority: "Medium", status: "Pending" },
  { id: "5", title: "Certificate Issuance - Product Management", type: "Certificate Issuance", requestedBy: "James Wilson", department: "Product", submittedDate: "Jan 24, 2025", priority: "Low", status: "Approved" },
  { id: "6", title: "Assessment Exception (Retake Request)", type: "Assessment Exception", requestedBy: "Fatima Ali", department: "Finance", submittedDate: "Jan 22, 2025", priority: "High", status: "Under Review" },
  { id: "7", title: "Compliance Training Extension (30 days)", type: "Compliance Extension", requestedBy: "Daniel Kim", department: "Legal & Compliance", submittedDate: "Jan 20, 2025", priority: "Medium", status: "Rejected" },
  { id: "8", title: "Workshop Venue Change Request", type: "Other Request", requestedBy: "Sophia Martinez", department: "Sales", submittedDate: "Jan 18, 2025", priority: "Low", status: "Approved" },
];

export const approvalStatusDistribution: LegendDatum[] = [
  { id: "pending", label: "Pending", value: 24, percent: 36, color: "#f59e0b" },
  { id: "approved", label: "Approved", value: 38, percent: 32, color: "#22c55e" },
  { id: "rejected", label: "Rejected", value: 5, percent: 12, color: "#ef4444" },
  { id: "under-review", label: "Under Review", value: 12, percent: 12, color: "#3b82f6" },
  { id: "revoked", label: "Revoked", value: 2, percent: 3, color: "#8b5cf6" },
  { id: "others", label: "Others", value: 3, percent: 5, color: "#94a3b8" },
];

export const recentApprovalActivity: FeedItem[] = [
  { id: "aa-1", avatarName: "Priya Sharma", title: "Priya Sharma approved", subtitle: "Trainer Onboarding Request", meta: "2 hours ago", icon: CheckCircle2, iconTone: "success" },
  { id: "aa-2", avatarName: "James Wilson", title: "James Wilson rejected", subtitle: "Assessment Exception Request", meta: "5 hours ago", icon: XCircle, iconTone: "danger" },
  { id: "aa-3", avatarName: "Ayesha Khan", title: "Ayesha Khan submitted", subtitle: "Learning Plan Assignment Request", meta: "1 day ago", icon: Send, iconTone: "info" },
  { id: "aa-4", avatarName: "Michael Chen", title: "Michael Chen approved", subtitle: "External Training Budget Request", meta: "1 day ago", icon: CheckCircle2, iconTone: "success" },
  { id: "aa-5", avatarName: "Sarah Ahmed", title: "Sarah Ahmed submitted", subtitle: "Course Enrollment Request", meta: "2 days ago", icon: FileEdit, iconTone: "info" },
];

export interface UrgentRequest {
  id: string;
  title: string;
  department: string;
  priority: ApprovalPriority;
  time: string;
}

export const urgentRequests: UrgentRequest[] = [
  { id: "1", title: "External Training Budget - AWS", department: "IT & Product", priority: "High", time: "2 hours ago" },
  { id: "2", title: "Data Analytics Enrollment", department: "Marketing", priority: "High", time: "5 hours ago" },
  { id: "3", title: "Security Compliance Extension", department: "Legal & Compliance", priority: "High", time: "1 day ago" },
  { id: "4", title: "Leadership Workshop Request", department: "Sales", priority: "Medium", time: "1 day ago" },
  { id: "5", title: "Assessment Retake Request", department: "Finance", priority: "Medium", time: "2 days ago" },
];

export const approvalTrendLabels = ["Dec 15", "Dec 22", "Dec 29", "Jan 5", "Jan 12", "Jan 19"];
export const approvalTrendBars = [
  { id: "submitted", label: "Submitted", color: "#3b82f6", values: [18, 24, 32, 20, 34, 30] },
  { id: "approved", label: "Approved", color: "#22c55e", values: [14, 20, 26, 17, 28, 26] },
  { id: "rejected", label: "Rejected", color: "#ef4444", values: [3, 4, 5, 2, 4, 3] },
];

export interface PendingCategory {
  id: string;
  label: string;
  icon: typeof GraduationCap;
  count: number;
}

export const pendingByCategory: PendingCategory[] = [
  { id: "1", label: "Course Enrollments", icon: GraduationCap, count: 8 },
  { id: "2", label: "External Training Budget", icon: Wallet, count: 6 },
  { id: "3", label: "Trainer Requests", icon: UserPlus, count: 4 },
  { id: "4", label: "Learning Plan Assignments", icon: ClipboardList, count: 3 },
  { id: "5", label: "Certificate Issuance", icon: Award, count: 2 },
  { id: "6", label: "Assessment Exceptions", icon: FileWarning, count: 1 },
  { id: "7", label: "Compliance Extensions", icon: ShieldAlert, count: 0 },
];

export const approvalQuickActions: QuickAction[] = [
  { id: "aqa-1", title: "Review Requests", subtitle: "View and act on pending approvals", icon: CheckSquare, tone: "info" },
  { id: "aqa-2", title: "Bulk Approve", subtitle: "Approve multiple requests", icon: Layers, tone: "success" },
  { id: "aqa-3", title: "Create Policy", subtitle: "Set approval rules and workflows", icon: FileText, tone: "warning" },
  { id: "aqa-4", title: "Export Approval Report", subtitle: "Download report (Excel / PDF)", icon: Download, tone: "neutral" },
];
