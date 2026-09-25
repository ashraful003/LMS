import { GitBranch, Users2, Star, Edit3, FilePlus2, UserCog, BarChart3, Search } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";
import type { LineSeries } from "@/components/charts/MultiLineChart";

export type CareerPathStatus = "Active" | "In Progress" | "Planning";

export interface CareerPath {
  id: string;
  name: string;
  department: string;
  targetRole: string;
  employeesAssigned: number;
  completionRate: number;
  status: CareerPathStatus;
}

export const careerPathStatusTone: Record<CareerPathStatus, StatusTone> = {
  Active: "success",
  "In Progress": "info",
  Planning: "warning",
};

export const careerDevelopmentStats: StatCardData[] = [
  { id: "total-career-paths", label: "Total Career Paths", value: "24", icon: "GitBranch", iconTone: "info", trend: { direction: "up", label: "+26% vs last month" } },
  { id: "active-paths", label: "Active Paths", value: "18", icon: "FileText", iconTone: "info", trend: { direction: "up", label: "+13% vs last month" } },
  { id: "employees-mapped", label: "Employees Mapped", value: "682", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+18% vs last month" } },
  { id: "readiness-rate", label: "Readiness Rate", value: "72%", icon: "Target", iconTone: "danger", trend: { direction: "up", label: "+8% vs last month" } },
  { id: "critical-roles-covered", label: "Critical Roles Covered", value: "15", icon: "ShieldCheck", iconTone: "success", trend: { direction: "up", label: "+25% vs last month" } },
  { id: "promotion-ready", label: "Promotion Ready", value: "96", icon: "Star", iconTone: "warning", trend: { direction: "up", label: "+42% vs last month" } },
];

export const careerPaths: CareerPath[] = [
  { id: "1", name: "Technical Leadership", department: "Engineering", targetRole: "Engineering Manager", employeesAssigned: 124, completionRate: 78, status: "Active" },
  { id: "2", name: "Data Science Track", department: "Data & Analytics", targetRole: "Senior Data Scientist", employeesAssigned: 86, completionRate: 65, status: "Active" },
  { id: "3", name: "Sales Leadership", department: "Sales & Business Dev.", targetRole: "Sales Director", employeesAssigned: 102, completionRate: 71, status: "Active" },
  { id: "4", name: "Operations Management", department: "Operations", targetRole: "Operations Manager", employeesAssigned: 64, completionRate: 52, status: "In Progress" },
  { id: "5", name: "People Management", department: "Human Resources", targetRole: "HR Business Partner", employeesAssigned: 58, completionRate: 69, status: "Active" },
  { id: "6", name: "Finance Leadership", department: "Finance & Accounting", targetRole: "Finance Manager", employeesAssigned: 46, completionRate: 48, status: "In Progress" },
  { id: "7", name: "Customer Success", department: "Customer Support", targetRole: "Customer Success Lead", employeesAssigned: 72, completionRate: 61, status: "Active" },
  { id: "8", name: "Product Management", department: "Product & Engineering", targetRole: "Product Manager", employeesAssigned: 69, completionRate: 55, status: "In Progress" },
  { id: "9", name: "Marketing Leadership", department: "Marketing", targetRole: "Marketing Manager", employeesAssigned: 51, completionRate: 67, status: "Active" },
  { id: "10", name: "General Management", department: "Leadership", targetRole: "Director", employeesAssigned: 36, completionRate: 44, status: "Planning" },
];

export const careerPathDistribution: LegendDatum[] = [
  { id: "leadership", label: "Leadership", value: 7, percent: 29, color: "#3b82f6" },
  { id: "technical", label: "Technical", value: 6, percent: 25, color: "#22c55e" },
  { id: "operations", label: "Operations", value: 4, percent: 17, color: "#f59e0b" },
  { id: "sales", label: "Sales", value: 3, percent: 13, color: "#8b5cf6" },
  { id: "support", label: "Support", value: 2, percent: 8, color: "#ef4444" },
  { id: "other", label: "Other", value: 2, percent: 8, color: "#94a3b8" },
];

export const recentPathUpdates: FeedItem[] = [
  { id: "pu-1", avatarName: "Ayesha Khan", title: "Ayesha Khan updated Technical Leadership path", meta: "2 hours ago", icon: Edit3, iconTone: "info" },
  { id: "pu-2", avatarName: "Michael Chen", title: "Michael Chen added 12 employees to Data Science Track", meta: "5 hours ago", icon: Users2, iconTone: "success" },
  { id: "pu-3", avatarName: "Priya Sharma", title: "Priya Sharma marked 8 employees as promotion ready", meta: "8 hours ago", icon: Star, iconTone: "warning" },
  { id: "pu-4", avatarName: "David Wilson", title: "David Wilson updated Operations Management path", meta: "1 day ago", icon: Edit3, iconTone: "info" },
  { id: "pu-5", avatarName: "Sarah Ahmed", title: "Sarah Ahmed created a new path for Customer Success", meta: "1 day ago", icon: GitBranch, iconTone: "success" },
];

export type ReadinessStatus = "Good" | "Moderate" | "At Risk";

export interface SuccessionRole {
  role: string;
  department: string;
  readiness: number;
  status: ReadinessStatus;
}

export const readinessStatusTone: Record<ReadinessStatus, StatusTone> = {
  Good: "success",
  Moderate: "warning",
  "At Risk": "danger",
};

export const successionReadiness: SuccessionRole[] = [
  { role: "Chief Technology Officer", department: "Engineering", readiness: 78, status: "Good" },
  { role: "Head of Sales", department: "Sales", readiness: 62, status: "Moderate" },
  { role: "Operations Director", department: "Operations", readiness: 48, status: "At Risk" },
  { role: "Finance Director", department: "Finance", readiness: 71, status: "Good" },
  { role: "CHRO", department: "Human Resources", readiness: 56, status: "Moderate" },
];

export const pathProgressTrendLabels = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];
export const pathProgressTrendSeries: LineSeries[] = [
  { id: "completion-rate", label: "Completion Rate", color: "#3b82f6", values: [48, 54, 58, 62, 65, 68], showValues: true },
  { id: "employees-mapped", label: "Employees Mapped", color: "#22c55e", values: [58, 64, 70, 75, 79, 82], showValues: true },
  { id: "promotion-ready", label: "Promotion Ready", color: "#8b5cf6", values: [28, 32, 36, 40, 43, 46], showValues: true },
];

export const careerDevelopmentQuickActions: QuickAction[] = [
  { id: "cdqa-1", title: "Create Career Path", subtitle: "Build new role-based development path", icon: FilePlus2, tone: "info" },
  { id: "cdqa-2", title: "Assign Employees", subtitle: "Map employees to career development paths", icon: UserCog, tone: "success" },
  { id: "cdqa-3", title: "View Readiness Report", subtitle: "Analyze succession readiness", icon: BarChart3, tone: "warning" },
  { id: "cdqa-4", title: "Review Skill Gaps", subtitle: "Identify gaps for target roles", icon: Search, tone: "neutral" },
];
