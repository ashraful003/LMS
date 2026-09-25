import { UserPlus, BookOpenCheck, CalendarPlus, BarChart3, Megaphone, ShieldCheck, Users2, Star } from "lucide-react";
import type { StatCardData, LegendDatum } from "@/lib/types";
import type { ProgressListItem } from "@/components/cards/ProgressListCard";
import type { ComplianceRow } from "@/components/cards/CompliancePanelCard";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { RankedProgressItem } from "@/components/cards/RankedProgressCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export const dashboardStats: StatCardData[] = [
  { id: "total-employees", label: "Total Employees", value: "860", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+5% from last month" } },
  { id: "active-learners", label: "Active Learners", value: "650", icon: "UserCheck", iconTone: "success", helperText: "76% of employees" },
  { id: "completion-rate", label: "Course Completion Rate", value: "78%", icon: "Target", iconTone: "neutral", trend: { direction: "up", label: "+8% from last month" } },
  { id: "compliance-status", label: "Compliance Status", value: "92%", icon: "ShieldCheck", iconTone: "success", trend: { direction: "up", label: "+4% from last month" } },
  { id: "upcoming-sessions", label: "Upcoming Sessions", value: "12", icon: "CalendarClock", iconTone: "info", helperText: "Next 30 days" },
  { id: "certificates-issued", label: "Certificates Issued", value: "1,240", icon: "Award", iconTone: "info", trend: { direction: "up", label: "+12% from last month" } },
];

export const departmentLearningProgress: ProgressListItem[] = [
  { label: "Engineering", percent: 88 },
  { label: "Sales & Marketing", percent: 76 },
  { label: "Product", percent: 82 },
  { label: "Human Resources", percent: 69 },
  { label: "Finance", percent: 91 },
  { label: "Customer Success", percent: 74 },
  { label: "Operations", percent: 68 },
  { label: "Legal & Compliance", percent: 95 },
];

export const complianceTraining: ComplianceRow[] = [
  { name: "Code of Conduct", completion: 92, status: "On Track", statusTone: "success", dueDate: "Jun 30, 2024" },
  { name: "Data Privacy (GDPR)", completion: 88, status: "On Track", statusTone: "success", dueDate: "Jun 30, 2024" },
  { name: "Information Security", completion: 76, status: "At Risk", statusTone: "warning", dueDate: "Jul 15, 2024" },
  { name: "Workplace Safety", completion: 95, status: "On Track", statusTone: "success", dueDate: "Jul 31, 2024" },
  { name: "Anti-Harassment", completion: 89, status: "On Track", statusTone: "success", dueDate: "Aug 15, 2024" },
  { name: "Diversity & Inclusion", completion: 72, status: "At Risk", statusTone: "warning", dueDate: "Aug 31, 2024" },
];

export const learningPlanOverview: LegendDatum[] = [
  { id: "completed", label: "Completed", value: 320, percent: 49, color: "#22c55e" },
  { id: "in-progress", label: "In Progress", value: 210, percent: 32, color: "#3b82f6" },
  { id: "not-started", label: "Not Started", value: 90, percent: 14, color: "#f59e0b" },
  { id: "overdue", label: "Overdue", value: 30, percent: 5, color: "#ef4444" },
];

export const upcomingSessions = [
  { date: "Jun 20, 2024", time: "10:00 AM", title: "Effective Leadership", trainer: "Dr. Sarah Khan", enrolled: "32 / 40" },
  { date: "Jun 22, 2024", time: "2:00 PM", title: "Data Security Essentials", trainer: "Rahul Mehta", enrolled: "28 / 30" },
  { date: "Jun 25, 2024", time: "11:00 AM", title: "Customer-Centric Mindset", trainer: "Anita Desai", enrolled: "18 / 25" },
  { date: "Jun 28, 2024", time: "3:00 PM", title: "Project Management Fundamentals", trainer: "Daniel Kim", enrolled: "22 / 30" },
];

export const pendingApprovals: FeedItem[] = [
  { id: "pa-1", title: "Course enrollment requests", subtitle: "Employees waiting for approval", value: "12", badge: { label: "High", tone: "danger" } },
  { id: "pa-2", title: "Learning plan approvals", subtitle: "Manager submissions", value: "8", badge: { label: "Medium", tone: "warning" } },
  { id: "pa-3", title: "External training nominations", subtitle: "Requires review", value: "5", badge: { label: "Low", tone: "info" } },
  { id: "pa-4", title: "New course requests", subtitle: "From department heads", value: "3", badge: { label: "Low", tone: "info" } },
];

export const recentEmployeeActivity: FeedItem[] = [
  { id: "act-1", avatarName: "Aisha Rahman", title: "Aisha Rahman", subtitle: "Completed a course · Data Privacy Essentials", meta: "2h ago" },
  { id: "act-2", avatarName: "Michael Tan", title: "Michael Tan", subtitle: "Started a learning plan · Leadership Development", meta: "4h ago" },
  { id: "act-3", avatarName: "Priya Sharma", title: "Priya Sharma", subtitle: "Passed assessment · Information Security", meta: "6h ago" },
  { id: "act-4", avatarName: "James Wilson", title: "James Wilson", subtitle: "Downloaded certificate · Project Management", meta: "8h ago" },
  { id: "act-5", avatarName: "Fatima Noor", title: "Fatima Noor", subtitle: "Enrolled in a course · Design Thinking", meta: "1d ago" },
];

export const topPerformingDepartments: RankedProgressItem[] = [
  { rank: 1, label: "Legal & Compliance", sublabel: "48 / 50", percent: 95 },
  { rank: 2, label: "Finance", sublabel: "92 / 100", percent: 91 },
  { rank: 3, label: "Engineering", sublabel: "220 / 250", percent: 88 },
  { rank: 4, label: "Product", sublabel: "74 / 90", percent: 82 },
  { rank: 5, label: "Sales & Marketing", sublabel: "120 / 160", percent: 76 },
];

export const announcements: FeedItem[] = [
  { id: "an-1", title: "New Leadership Program Launch", subtitle: "We're excited to launch our new Leadership...", meta: "2d ago", icon: Megaphone, iconTone: "danger" },
  { id: "an-2", title: "Updated Compliance Training", subtitle: "The 2024 compliance training modules are now...", meta: "4d ago", icon: ShieldCheck, iconTone: "info" },
  { id: "an-3", title: "HR Town Hall — June 28", subtitle: "Join us for the quarterly HR town hall to discuss...", meta: "6d ago", icon: Users2, iconTone: "success" },
  { id: "an-4", title: "Learning Champions Recognized", subtitle: "Congratulations to our Q2 Learning Champions!", meta: "1w ago", icon: Star, iconTone: "warning" },
];

export const dashboardQuickActions: QuickAction[] = [
  { id: "qa-1", title: "Add Employee", subtitle: "Create new user account", icon: UserPlus, tone: "info" },
  { id: "qa-2", title: "Assign Learning Plan", subtitle: "Assign to employees", icon: BookOpenCheck, tone: "success" },
  { id: "qa-3", title: "Create Session", subtitle: "Schedule training session", icon: CalendarPlus, tone: "warning" },
  { id: "qa-4", title: "View Reports", subtitle: "Learning & compliance", icon: BarChart3, tone: "neutral" },
];
