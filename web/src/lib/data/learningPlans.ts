import { Plus, UserPlus, Copy, BarChart3, Layers, BookOpen, Users2, CalendarClock, AlertTriangle, FileText } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { RankedProgressItem } from "@/components/cards/RankedProgressCard";
import type { ProgressListItem } from "@/components/cards/ProgressListCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export interface LearningPlan {
  id: string;
  name: string;
  audience: string;
  assigned: number;
  courses: number;
  completionRate: number;
  status: string;
  statusTone: StatusTone;
  dueDate: string;
}

export const learningPlanStats: StatCardData[] = [
  { id: "total-plans", label: "Total Learning Plans", value: "28", icon: "FileText", iconTone: "info", trend: { direction: "up", label: "+27% from last month" } },
  { id: "active-plans", label: "Active Plans", value: "24", icon: "Layers", iconTone: "success", trend: { direction: "up", label: "+20% from last month" } },
  { id: "assigned-employees", label: "Assigned Employees", value: "672", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+18% from last month" } },
  { id: "completion-rate", label: "Completion Rate", value: "76%", icon: "Target", iconTone: "success", trend: { direction: "up", label: "+9% from last month" } },
  { id: "due-soon", label: "Due Soon", value: "5", icon: "CalendarClock", iconTone: "warning", trend: { direction: "up", label: "+2 from last month" } },
  { id: "overdue-plans", label: "Overdue Plans", value: "3", icon: "AlertTriangle", iconTone: "danger", trend: { direction: "up", label: "+1 from last month" } },
];

export const learningPlans: LearningPlan[] = [
  { id: "1", name: "New Employee Onboarding", audience: "All Employees", assigned: 120, courses: 8, completionRate: 92, status: "Active", statusTone: "success", dueDate: "Dec 31, 2024" },
  { id: "2", name: "Leadership Development", audience: "Management", assigned: 85, courses: 6, completionRate: 78, status: "Active", statusTone: "success", dueDate: "Jan 20, 2025" },
  { id: "3", name: "Cybersecurity Awareness", audience: "All Employees", assigned: 860, courses: 4, completionRate: 68, status: "Active", statusTone: "success", dueDate: "Feb 15, 2025" },
  { id: "4", name: "Sales Excellence", audience: "Sales & Marketing", assigned: 160, courses: 8, completionRate: 74, status: "Active", statusTone: "success", dueDate: "Jan 31, 2025" },
  { id: "5", name: "Technical Skills Upgrade", audience: "Engineering", assigned: 120, courses: 10, completionRate: 81, status: "Active", statusTone: "success", dueDate: "Feb 28, 2025" },
  { id: "6", name: "Customer Service Mastery", audience: "Customer Success", assigned: 74, courses: 6, completionRate: 69, status: "Due Soon", statusTone: "warning", dueDate: "Jan 25, 2025" },
  { id: "7", name: "Compliance & Ethics", audience: "All Employees", assigned: 860, courses: 5, completionRate: 88, status: "Active", statusTone: "success", dueDate: "Mar 15, 2025" },
  { id: "8", name: "Diversity & Inclusion", audience: "All Employees", assigned: 540, courses: 4, completionRate: 62, status: "Due Soon", statusTone: "warning", dueDate: "Jan 28, 2025" },
  { id: "9", name: "Product Knowledge", audience: "Product", assigned: 90, courses: 7, completionRate: 58, status: "Overdue", statusTone: "danger", dueDate: "Jan 10, 2025" },
  { id: "10", name: "Finance for Non-Finance", audience: "Operations & Finance", assigned: 68, courses: 5, completionRate: 53, status: "Overdue", statusTone: "danger", dueDate: "Jan 12, 2025" },
];

export const learningPlanDistribution: LegendDatum[] = [
  { id: "completed", label: "Completed", value: 240, percent: 36, color: "#22c55e" },
  { id: "in-progress", label: "In Progress", value: 252, percent: 38, color: "#3b82f6" },
  { id: "not-started", label: "Not Started", value: 135, percent: 20, color: "#f59e0b" },
  { id: "overdue", label: "Overdue", value: 45, percent: 7, color: "#ef4444" },
];

export const departmentPlanProgress: ProgressListItem[] = [
  { label: "Legal & Compliance", percent: 92 },
  { label: "Finance", percent: 84 },
  { label: "Engineering", percent: 78 },
  { label: "Human Resources", percent: 76 },
  { label: "Sales & Marketing", percent: 72 },
  { label: "Customer Success", percent: 68 },
  { label: "Product", percent: 64 },
  { label: "Operations", percent: 61 },
];

export const topPerformingLearningPlans: RankedProgressItem[] = [
  { rank: 1, label: "New Employee Onboarding", percent: 92 },
  { rank: 2, label: "Compliance & Ethics", percent: 88 },
  { rank: 3, label: "Technical Skills Upgrade", percent: 81 },
  { rank: 4, label: "Leadership Development", percent: 78 },
  { rank: 5, label: "Sales Excellence", percent: 74 },
];

export const recentPlanUpdates: FeedItem[] = [
  { id: "pu-1", title: "Leadership Development plan", subtitle: "Completed by 12 employees", meta: "2h ago", icon: Layers, iconTone: "success" },
  { id: "pu-2", title: "Cybersecurity Awareness", subtitle: "Added 3 new courses", meta: "5h ago", icon: BookOpen, iconTone: "info" },
  { id: "pu-3", title: "Diversity & Inclusion plan", subtitle: "Assigned to 40 new employees", meta: "1d ago", icon: Users2, iconTone: "info" },
  { id: "pu-4", title: "Customer Service Mastery", subtitle: "Due date changed to Jan 25, 2025", meta: "1d ago", icon: CalendarClock, iconTone: "warning" },
  { id: "pu-5", title: "Product Knowledge plan", subtitle: "Marked as overdue", meta: "2d ago", icon: AlertTriangle, iconTone: "danger" },
  { id: "pu-6", title: "New Employee Onboarding", subtitle: "Completion rate increased to 92%", meta: "3d ago", icon: FileText, iconTone: "info" },
];

export const learningPlanQuickActions: QuickAction[] = [
  { id: "lqa-1", title: "Create Learning Plan", subtitle: "Build a new plan", icon: Plus, tone: "info" },
  { id: "lqa-2", title: "Assign Employees", subtitle: "Assign to individuals or departments", icon: UserPlus, tone: "success" },
  { id: "lqa-3", title: "Duplicate Plan", subtitle: "Create from existing plan", icon: Copy, tone: "warning" },
  { id: "lqa-4", title: "View Plan Reports", subtitle: "Progress and completion analytics", icon: BarChart3, tone: "neutral" },
];
