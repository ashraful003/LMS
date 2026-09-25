import { Plus, UserCog, ClipboardList, BarChart3 } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { RankedProgressItem } from "@/components/cards/RankedProgressCard";
import type { ProgressListItem } from "@/components/cards/ProgressListCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export interface Department {
  id: string;
  name: string;
  head: string;
  employees: number;
  activeLearners: number;
  completionRate: number;
  complianceStatus: string;
  complianceTone: StatusTone;
}

export const departmentStats: StatCardData[] = [
  { id: "total-departments", label: "Total Departments", value: "12", icon: "LayoutGrid", iconTone: "info", trend: { direction: "up", label: "+20% from last month" } },
  { id: "active-department-heads", label: "Active Department Heads", value: "11", icon: "UserCog", iconTone: "success", trend: { direction: "up", label: "+10% from last month" } },
  { id: "employees-covered", label: "Employees Covered", value: "860", icon: "Users", iconTone: "info", helperText: "100% of organization" },
  { id: "average-completion-rate", label: "Average Completion Rate", value: "78%", icon: "TrendingUp", iconTone: "success", trend: { direction: "up", label: "+8% from last month" } },
  { id: "at-risk-departments", label: "At-Risk Departments", value: "2", icon: "AlertTriangle", iconTone: "danger", trend: { direction: "up", label: "+1 from last month" } },
];

export const departments: Department[] = [
  { id: "1", name: "Engineering", head: "Daniel Kim", employees: 120, activeLearners: 98, completionRate: 88, complianceStatus: "Compliant", complianceTone: "success" },
  { id: "2", name: "Sales & Marketing", head: "Sarah Khan", employees: 160, activeLearners: 120, completionRate: 76, complianceStatus: "Compliant", complianceTone: "success" },
  { id: "3", name: "Human Resources", head: "Lisa Wong", employees: 48, activeLearners: 32, completionRate: 82, complianceStatus: "Compliant", complianceTone: "success" },
  { id: "4", name: "Finance", head: "Rahul Mehta", employees: 92, activeLearners: 68, completionRate: 91, complianceStatus: "Compliant", complianceTone: "success" },
  { id: "5", name: "Customer Success", head: "Priya Sharma", employees: 74, activeLearners: 52, completionRate: 74, complianceStatus: "At Risk", complianceTone: "warning" },
  { id: "6", name: "Product", head: "James Wilson", employees: 90, activeLearners: 64, completionRate: 80, complianceStatus: "Compliant", complianceTone: "success" },
  { id: "7", name: "Operations", head: "Kevin Pereira", employees: 68, activeLearners: 46, completionRate: 68, complianceStatus: "At Risk", complianceTone: "warning" },
  { id: "8", name: "Legal & Compliance", head: "Fatima Noor", employees: 40, activeLearners: 28, completionRate: 95, complianceStatus: "Compliant", complianceTone: "success" },
];

export const departmentDistribution: LegendDatum[] = [
  { id: "engineering", label: "Engineering", value: 120, percent: 14, color: "#3b82f6" },
  { id: "sales-marketing", label: "Sales & Marketing", value: 160, percent: 19, color: "#22c55e" },
  { id: "product", label: "Product", value: 90, percent: 10, color: "#f59e0b" },
  { id: "operations", label: "Operations", value: 68, percent: 8, color: "#ef4444" },
  { id: "finance", label: "Finance", value: 92, percent: 11, color: "#8b5cf6" },
  { id: "customer-success", label: "Customer Success", value: 74, percent: 9, color: "#0ea5e9" },
  { id: "human-resources", label: "Human Resources", value: 48, percent: 6, color: "#ec4899" },
  { id: "legal-compliance", label: "Legal & Compliance", value: 40, percent: 5, color: "#a855f7" },
  { id: "others", label: "Others", value: 168, percent: 20, color: "#94a3b8" },
];

export const departmentLearningProgress: ProgressListItem[] = [
  { label: "Legal & Compliance", percent: 95 },
  { label: "Finance", percent: 91 },
  { label: "Engineering", percent: 88 },
  { label: "Human Resources", percent: 82 },
  { label: "Product", percent: 80 },
  { label: "Sales & Marketing", percent: 76 },
  { label: "Customer Success", percent: 74 },
  { label: "Operations", percent: 68 },
];

export const topPerformingDepartments: RankedProgressItem[] = [
  { rank: 1, label: "Legal & Compliance", percent: 95 },
  { rank: 2, label: "Finance", percent: 91 },
  { rank: 3, label: "Engineering", percent: 88 },
  { rank: 4, label: "Human Resources", percent: 82 },
  { rank: 5, label: "Product", percent: 80 },
];

export const recentDepartmentUpdates: FeedItem[] = [
  { id: "du-1", title: "Engineering completed 3 new courses", subtitle: "95 employees completed the training", meta: "2h ago", icon: UserCog, iconTone: "success" },
  { id: "du-2", title: "HR launched new learning plan", subtitle: "Diversity & Inclusion program", meta: "5h ago", icon: ClipboardList, iconTone: "info" },
  { id: "du-3", title: "Finance achieved 90% completion rate", subtitle: "Up by 12% from last month", meta: "1d ago", icon: BarChart3, iconTone: "success" },
  { id: "du-4", title: "Operations marked as at risk", subtitle: "Completion rate below 70%", meta: "2d ago", icon: BarChart3, iconTone: "warning" },
  { id: "du-5", title: "Sales & Marketing added 20 new learners", subtitle: "New team members enrolled", meta: "3d ago", icon: UserCog, iconTone: "info" },
];

export const departmentQuickActions: QuickAction[] = [
  { id: "dqa-1", title: "Add Department", subtitle: "Create a new department", icon: Plus, tone: "info" },
  { id: "dqa-2", title: "Assign Department Head", subtitle: "Assign or change head", icon: UserCog, tone: "success" },
  { id: "dqa-3", title: "Create Learning Plan", subtitle: "Assign to department", icon: ClipboardList, tone: "warning" },
  { id: "dqa-4", title: "View Department Reports", subtitle: "Learning & compliance", icon: BarChart3, tone: "neutral" },
];
