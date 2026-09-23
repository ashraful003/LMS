import {
  Crown,
  Users2,
  GraduationCap,
  FileText,
  ShieldCheck,
  UsersRound,
  DollarSign,
  FileStack,
  type LucideIcon,
} from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export type RoleScope = "Organization" | "Department";
export type RoleStatus = "Active" | "Inactive";
export type AccessRequestStatus = "Pending" | "Approved" | "Denied";

export const roleStatusTone: Record<RoleStatus, StatusTone> = {
  Active: "success",
  Inactive: "warning",
};

export const accessRequestStatusTone: Record<AccessRequestStatus, StatusTone> = {
  Pending: "warning",
  Approved: "success",
  Denied: "danger",
};

export const roleIcon: Record<string, LucideIcon> = {
  "HR-L&D Manager": Crown,
  "Department Manager": Users2,
  Trainer: GraduationCap,
  Reviewer: FileText,
  "Compliance Lead": ShieldCheck,
  "Learning Coordinator": UsersRound,
  "Finance Approver": DollarSign,
  "Content Moderator": FileStack,
};

export const roleIconTone: Record<string, StatusTone> = {
  "HR-L&D Manager": "warning",
  "Department Manager": "info",
  Trainer: "info",
  Reviewer: "neutral",
  "Compliance Lead": "info",
  "Learning Coordinator": "success",
  "Finance Approver": "warning",
  "Content Moderator": "info",
};

export interface Role {
  id: string;
  name: string;
  scope: RoleScope;
  assignedUsers: number;
  permissionCount: number;
  status: RoleStatus;
  lastUpdated: string;
}

export const rolesStats: StatCardData[] = [
  { id: "total-roles", label: "Total Roles", value: "12", icon: "Users2", iconTone: "success", trend: { direction: "up", label: "+20% vs. last year" } },
  { id: "active-users-access", label: "Active Users with Access", value: "742", icon: "UserCheck", iconTone: "info", trend: { direction: "up", label: "+12% vs. last year" } },
  { id: "custom-permission-groups", label: "Custom Permission Groups", value: "8", icon: "Layers", iconTone: "info", trend: { direction: "up", label: "+33% vs. last year" } },
  { id: "pending-access-requests", label: "Pending Access Requests", value: "18", icon: "Clock", iconTone: "danger", trend: { direction: "up", label: "+50% vs. last year" } },
  { id: "sso-enabled-users", label: "SSO-Enabled Users", value: "620", icon: "ShieldCheck", iconTone: "info", trend: { direction: "up", label: "+28% vs. last year" } },
  { id: "access-policy-compliance", label: "Access Policy Compliance", value: "98%", icon: "BadgeCheck", iconTone: "success", trend: { direction: "up", label: "+2% vs. last year" } },
];

export const roles: Role[] = [
  { id: "1", name: "HR-L&D Manager", scope: "Organization", assignedUsers: 6, permissionCount: 48, status: "Active", lastUpdated: "Oct 10, 2025" },
  { id: "2", name: "Department Manager", scope: "Department", assignedUsers: 48, permissionCount: 32, status: "Active", lastUpdated: "Sep 28, 2025" },
  { id: "3", name: "Trainer", scope: "Department", assignedUsers: 72, permissionCount: 28, status: "Active", lastUpdated: "Sep 15, 2025" },
  { id: "4", name: "Reviewer", scope: "Department", assignedUsers: 36, permissionCount: 20, status: "Active", lastUpdated: "Aug 30, 2025" },
  { id: "5", name: "Compliance Lead", scope: "Organization", assignedUsers: 4, permissionCount: 38, status: "Active", lastUpdated: "Sep 22, 2025" },
  { id: "6", name: "Learning Coordinator", scope: "Department", assignedUsers: 58, permissionCount: 26, status: "Active", lastUpdated: "Sep 12, 2025" },
  { id: "7", name: "Finance Approver", scope: "Organization", assignedUsers: 8, permissionCount: 22, status: "Active", lastUpdated: "Aug 25, 2025" },
  { id: "8", name: "Content Moderator", scope: "Organization", assignedUsers: 10, permissionCount: 24, status: "Inactive", lastUpdated: "Jul 18, 2025" },
];

export const permissionDistribution: LegendDatum[] = [
  { id: "admin", label: "Admin", value: 31, percent: 22, color: "#3b82f6" },
  { id: "learning", label: "Learning", value: 34, percent: 24, color: "#22c55e" },
  { id: "reporting", label: "Reporting", value: 23, percent: 16, color: "#f59e0b" },
  { id: "compliance", label: "Compliance", value: 20, percent: 14, color: "#8b5cf6" },
  { id: "finance", label: "Finance", value: 14, percent: 10, color: "#ef4444" },
  { id: "content", label: "Content", value: 11, percent: 8, color: "#f97316" },
  { id: "other", label: "Other", value: 9, percent: 6, color: "#94a3b8" },
];

export interface AccessRequest {
  id: string;
  name: string;
  department: string;
  status: AccessRequestStatus;
  requestedOn: string;
}

export const recentAccessRequests: AccessRequest[] = [
  { id: "ar-1", name: "Rahim Uddin", department: "Marketing Department", status: "Pending", requestedOn: "2 hours ago" },
  { id: "ar-2", name: "Sarah Khan", department: "Sales Department", status: "Approved", requestedOn: "6 hours ago" },
  { id: "ar-3", name: "Tanvir Ahmed", department: "Content Team", status: "Pending", requestedOn: "1 day ago" },
  { id: "ar-4", name: "Nusrat Jahan", department: "Finance Department", status: "Denied", requestedOn: "1 day ago" },
  { id: "ar-5", name: "Kevin Chen", department: "IT Department", status: "Approved", requestedOn: "2 days ago" },
];

export const recentAccessRequestFeed: FeedItem[] = recentAccessRequests.map((r) => ({
  id: r.id,
  title: r.name,
  subtitle: r.department,
  avatarName: r.name,
  badge: { label: r.status, tone: accessRequestStatusTone[r.status] },
  meta: r.requestedOn,
}));

export type PermissionAccess = "yes" | "no";

export interface PermissionMatrixRow {
  module: string;
  hrLdManager: PermissionAccess;
  deptManager: PermissionAccess;
  trainer: PermissionAccess;
  reviewer: PermissionAccess;
  financeApprover: PermissionAccess;
}

export const permissionMatrix: PermissionMatrixRow[] = [
  { module: "Manage Users", hrLdManager: "yes", deptManager: "yes", trainer: "no", reviewer: "no", financeApprover: "yes" },
  { module: "Manage Learning Plans", hrLdManager: "yes", deptManager: "yes", trainer: "yes", reviewer: "no", financeApprover: "no" },
  { module: "Approve Enrollments", hrLdManager: "yes", deptManager: "yes", trainer: "no", reviewer: "yes", financeApprover: "no" },
  { module: "View Reports", hrLdManager: "yes", deptManager: "yes", trainer: "yes", reviewer: "yes", financeApprover: "yes" },
  { module: "Manage Budget & Spend", hrLdManager: "yes", deptManager: "no", trainer: "no", reviewer: "no", financeApprover: "yes" },
  { module: "Manage Content", hrLdManager: "yes", deptManager: "no", trainer: "yes", reviewer: "yes", financeApprover: "no" },
];

export interface RoleChange {
  id: string;
  name: string;
  description: string;
  meta: string;
  tone: StatusTone;
  icon: LucideIcon;
}

export const recentRoleChanges: RoleChange[] = [
  { id: "rc-1", name: "Ayesha Rahman", description: "Role updated to Department Manager", meta: "3 hours ago", tone: "info", icon: Users2 },
  { id: "rc-2", name: "Mohammad Ali", description: "Added to Trainer role", meta: "1 day ago", tone: "success", icon: GraduationCap },
  { id: "rc-3", name: "Fatima Noor", description: "Role updated to Reviewer", meta: "1 day ago", tone: "info", icon: FileText },
  { id: "rc-4", name: "James Wilson", description: "Removed from Content Moderator", meta: "2 days ago", tone: "danger", icon: FileStack },
  { id: "rc-5", name: "Sadia Islam", description: "Added to Compliance Lead", meta: "3 days ago", tone: "info", icon: ShieldCheck },
];

export const roleChangesFeed: FeedItem[] = recentRoleChanges.map((c) => ({
  id: c.id,
  title: c.name,
  subtitle: c.description,
  icon: c.icon,
  iconTone: c.tone,
  meta: c.meta,
}));

export const rolesQuickActions: QuickAction[] = [
  { id: "rqa-1", title: "Create Role", subtitle: "Define a new role with permissions", icon: Users2, tone: "success" },
  { id: "rqa-2", title: "Assign Access", subtitle: "Add users to roles or groups", icon: ShieldCheck, tone: "info" },
  { id: "rqa-3", title: "Review Requests", subtitle: "Approve or deny access requests", icon: FileText, tone: "neutral" },
  { id: "rqa-4", title: "Export Access Report", subtitle: "Download role and permission data", icon: FileStack, tone: "warning" },
];
