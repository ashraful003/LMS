import { UserPlus, Upload, ClipboardList, Megaphone } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  learningPlans: number;
  status: string;
  statusTone: StatusTone;
  lastActivity: string;
}

export const employeeStats: StatCardData[] = [
  { id: "total-employees", label: "Total Employees", value: "860", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+5% from last month" } },
  { id: "active-learners", label: "Active Learners", value: "650", icon: "UserCheck", iconTone: "success", helperText: "76% of employees" },
  { id: "pending-invitations", label: "Pending Invitations", value: "48", icon: "Send", iconTone: "warning", trend: { direction: "down", label: "-12% from last month" } },
  { id: "managers", label: "Managers", value: "82", icon: "UsersRound", iconTone: "info", helperText: "10% of employees" },
  { id: "deactivated-users", label: "Deactivated Users", value: "30", icon: "UserX", iconTone: "danger", helperText: "3% of total accounts" },
];

export const employees: Employee[] = [
  { id: "1", name: "Aisha Rahman", email: "aisha.rahman@acme.com", department: "Data & Analytics", role: "Employee", learningPlans: 3, status: "Active", statusTone: "success", lastActivity: "2h ago" },
  { id: "2", name: "Michael Tan", email: "michael.tan@acme.com", department: "Leadership", role: "Manager", learningPlans: 5, status: "Active", statusTone: "success", lastActivity: "4h ago" },
  { id: "3", name: "Priya Sharma", email: "priya.sharma@acme.com", department: "Information Security", role: "Employee", learningPlans: 2, status: "Active", statusTone: "success", lastActivity: "6h ago" },
  { id: "4", name: "James Wilson", email: "james.wilson@acme.com", department: "Product", role: "Employee", learningPlans: 4, status: "Active", statusTone: "success", lastActivity: "8h ago" },
  { id: "5", name: "Fatima Noor", email: "fatima.noor@acme.com", department: "Design", role: "Employee", learningPlans: 1, status: "Active", statusTone: "success", lastActivity: "1d ago" },
  { id: "6", name: "Daniel Kim", email: "daniel.kim@acme.com", department: "Engineering", role: "Manager", learningPlans: 6, status: "Active", statusTone: "success", lastActivity: "1d ago" },
  { id: "7", name: "Sara Ali", email: "sara.ali@acme.com", department: "Human Resources", role: "Employee", learningPlans: 2, status: "Active", statusTone: "success", lastActivity: "2d ago" },
  { id: "8", name: "Rahul Mehta", email: "rahul.mehta@acme.com", department: "Finance", role: "Employee", learningPlans: 3, status: "Invited", statusTone: "warning", lastActivity: "3d ago" },
  { id: "9", name: "Anita Desai", email: "anita.desai@acme.com", department: "Customer Success", role: "Manager", learningPlans: 4, status: "Active", statusTone: "success", lastActivity: "3d ago" },
  { id: "10", name: "Kevin Pereira", email: "kevin.pereira@acme.com", department: "Sales & Marketing", role: "Employee", learningPlans: 1, status: "Inactive", statusTone: "neutral", lastActivity: "7d ago" },
];

export const employeeStatusDistribution: LegendDatum[] = [
  { id: "active", label: "Active", value: 650, percent: 76, color: "#22c55e" },
  { id: "invited", label: "Invited", value: 48, percent: 6, color: "#f59e0b" },
  { id: "inactive", label: "Inactive", value: 30, percent: 3, color: "#3b82f6" },
  { id: "deactivated", label: "Deactivated", value: 30, percent: 3, color: "#ef4444" },
  { id: "others", label: "Others", value: 102, percent: 12, color: "#94a3b8" },
];

export const recentInvitations: FeedItem[] = [
  { id: "inv-1", avatarName: "Rohan Tiwari", title: "Rohan Tiwari", subtitle: "Invitation sent", meta: "2h ago", badge: { label: "Pending", tone: "warning" } },
  { id: "inv-2", avatarName: "Sneha Nair", title: "Sneha Nair", subtitle: "Account activated", meta: "5h ago", badge: { label: "Approved", tone: "success" } },
  { id: "inv-3", avatarName: "Arjun Kulkarni", title: "Arjun Kulkarni", subtitle: "Invitation sent", meta: "1d ago", badge: { label: "Pending", tone: "warning" } },
  { id: "inv-4", avatarName: "Leena Patel", title: "Leena Patel", subtitle: "Account activated", meta: "1d ago", badge: { label: "Approved", tone: "success" } },
  { id: "inv-5", avatarName: "Marcus Lee", title: "Marcus Lee", subtitle: "Invitation sent", meta: "2d ago", badge: { label: "Pending", tone: "warning" } },
];

export const recentlyActiveEmployees: FeedItem[] = [
  { id: "ra-1", avatarName: "Aisha Rahman", title: "Aisha Rahman", subtitle: "Completed a course", meta: "2h ago" },
  { id: "ra-2", avatarName: "Michael Tan", title: "Michael Tan", subtitle: "Viewed learning plan", meta: "4h ago" },
  { id: "ra-3", avatarName: "Priya Sharma", title: "Priya Sharma", subtitle: "Passed assessment", meta: "6h ago" },
  { id: "ra-4", avatarName: "James Wilson", title: "James Wilson", subtitle: "Downloaded certificate", meta: "8h ago" },
  { id: "ra-5", avatarName: "Fatima Noor", title: "Fatima Noor", subtitle: "Enrolled in a course", meta: "1d ago" },
];

export const newEmployeesByWeek = [
  { label: "Jun 1-7", value: 4 },
  { label: "Jun 8-14", value: 7 },
  { label: "Jun 15-21", value: 6 },
  { label: "Jun 22-30", value: 7 },
];

export const onboardingProgress: LegendDatum[] = [
  { id: "completed", label: "Completed onboarding", value: 18, percent: 75, color: "#22c55e" },
  { id: "in-progress", label: "In progress", value: 4, percent: 17, color: "#3b82f6" },
  { id: "not-started", label: "Not started", value: 2, percent: 8, color: "#ef4444" },
];

export const employeeQuickActions: QuickAction[] = [
  { id: "eqa-1", title: "Add Employee", subtitle: "Create new user account", icon: UserPlus, tone: "info" },
  { id: "eqa-2", title: "Bulk Import", subtitle: "Import via CSV file", icon: Upload, tone: "success" },
  { id: "eqa-3", title: "Assign Learning Plan", subtitle: "Assign to employees", icon: ClipboardList, tone: "warning" },
  { id: "eqa-4", title: "Send Announcement", subtitle: "Notify employees", icon: Megaphone, tone: "neutral" },
];
