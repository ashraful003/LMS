import { UserPlus2, Palette, TrendingUp, ShieldAlert, Users2, RefreshCw, FileText, Ban } from "lucide-react";
import type { StatusTone } from "@/lib/types";
import type { PlanTier } from "@/components/common/PlanBadge";
import type { FeedItem } from "@/components/cards/FeedCard";

export const organizationsStats = {
  totalOrganizations: { value: "24", helperText: "+3 from last month" },
  activeTenants: { value: "22", helperText: "+1 from last month" },
  pendingApprovals: { value: "3", note: "Needs review" },
  expiringThisMonth: { value: "4", note: "Renewal required" },
};

export type OrgStatus = "Active" | "Pending" | "Suspended";
export type TenantStatus = "Active" | "Trial";

export const orgStatusTone: Record<OrgStatus, StatusTone> = {
  Active: "success",
  Pending: "warning",
  Suspended: "danger",
};

export const tenantStatusTone: Record<TenantStatus, StatusTone> = {
  Active: "success",
  Trial: "info",
};

export interface Organization {
  id: string;
  code: string;
  name: string;
  admin: string;
  plan: PlanTier;
  activeLearners: number;
  seatsUsed: number;
  seatsTotal: number;
  seatPercent: number;
  status: OrgStatus;
  renewalDate: string;
}

export const organizations: Organization[] = [
  { id: "1", code: "AC", name: "Acme Corp", admin: "Sarah Khan", plan: "Enterprise", activeLearners: 860, seatsUsed: 860, seatsTotal: 1000, seatPercent: 86, status: "Active", renewalDate: "Jun 14, 2025" },
  { id: "2", code: "GT", name: "GlobalTech", admin: "Rahul Mehta", plan: "Business", activeLearners: 650, seatsUsed: 650, seatsTotal: 1000, seatPercent: 65, status: "Active", renewalDate: "Jun 10, 2025" },
  { id: "3", code: "IS", name: "InnovateSoft", admin: "Amina Rahman", plan: "Business", activeLearners: 420, seatsUsed: 420, seatsTotal: 500, seatPercent: 84, status: "Pending", renewalDate: "Jul 22, 2025" },
  { id: "4", code: "BL", name: "BrightLearn", admin: "Daniel Kim", plan: "Growth", activeLearners: 310, seatsUsed: 310, seatsTotal: 500, seatPercent: 62, status: "Active", renewalDate: "May 28, 2025" },
  { id: "5", code: "NS", name: "NextStep Ltd.", admin: "Fatima Noor", plan: "Growth", activeLearners: 280, seatsUsed: 280, seatsTotal: 500, seatPercent: 56, status: "Active", renewalDate: "Aug 15, 2025" },
  { id: "6", code: "AM", name: "Apex Manufacturing", admin: "James Wilson", plan: "Enterprise", activeLearners: 520, seatsUsed: 520, seatsTotal: 1000, seatPercent: 52, status: "Suspended", renewalDate: "Jun 30, 2025" },
  { id: "7", code: "CW", name: "CareWell Health", admin: "Dr. Maria Ali", plan: "Business", activeLearners: 360, seatsUsed: 360, seatsTotal: 500, seatPercent: 72, status: "Active", renewalDate: "Jul 08, 2025" },
];

export const tenantHealthOverview = [
  { id: "active", label: "Active", value: 22, percent: 92, color: "#22c55e" },
  { id: "trial", label: "Trial", value: 1, percent: 4, color: "#3b82f6" },
  { id: "pending", label: "Pending", value: 3, percent: 12, color: "#f59e0b" },
  { id: "suspended", label: "Suspended", value: 1, percent: 4, color: "#ef4444" },
];

export type RequestPriority = "High" | "Medium" | "Low";
export const requestPriorityTone: Record<RequestPriority, StatusTone> = {
  High: "danger",
  Medium: "warning",
  Low: "success",
};

export const recentRequests: FeedItem[] = [
  { id: "1", title: "Seat increase request", subtitle: "GlobalTech · +200 seats", icon: UserPlus2, iconTone: "info", badge: { label: "Pending", tone: "warning" }, meta: "2h ago" },
  { id: "2", title: "Branding setup pending", subtitle: "InnovateSoft · Custom domain", icon: Palette, iconTone: "neutral", badge: { label: "Medium", tone: "warning" }, meta: "5h ago" },
  { id: "3", title: "Plan upgrade request", subtitle: "CareWell Health · Business → Enterprise", icon: TrendingUp, iconTone: "success", badge: { label: "Low", tone: "success" }, meta: "1d ago" },
  { id: "4", title: "Organization access review", subtitle: "Apex Manufacturing", icon: ShieldAlert, iconTone: "danger", badge: { label: "High", tone: "danger" }, meta: "1d ago" },
];

export const recentTenantActivity: FeedItem[] = [
  { id: "1", title: "Acme Corp updated seat allocation", icon: Users2, iconTone: "info", meta: "2h ago" },
  { id: "2", title: "GlobalTech renewed their subscription", icon: RefreshCw, iconTone: "success", meta: "5h ago" },
  { id: "3", title: "InnovateSoft submitted a new request", icon: FileText, iconTone: "neutral", meta: "8h ago" },
  { id: "4", title: "BrightLearn updated organization settings", icon: Palette, iconTone: "neutral", meta: "1d ago" },
  { id: "5", title: "Apex Manufacturing account suspended", icon: Ban, iconTone: "danger", meta: "1d ago" },
];

export interface RecentlyAddedOrganization {
  id: string;
  code: string;
  name: string;
  admin: string;
  plan: PlanTier;
  addedDate: string;
  status: TenantStatus;
}

export const recentlyAddedOrganizations: RecentlyAddedOrganization[] = [
  { id: "1", code: "NG", name: "NovaGen Solutions", admin: "Liam Carter", plan: "Growth", addedDate: "Jun 12, 2024", status: "Active" },
  { id: "2", code: "ED", name: "EduBridge", admin: "Sana Malik", plan: "Business", addedDate: "Jun 08, 2024", status: "Active" },
  { id: "3", code: "HC", name: "HealthSync", admin: "Dr. Ahmed Rizvi", plan: "Business", addedDate: "Jun 05, 2024", status: "Trial" },
  { id: "4", code: "SF", name: "SkillForge", admin: "Nina Patel", plan: "Growth", addedDate: "May 28, 2024", status: "Active" },
];
