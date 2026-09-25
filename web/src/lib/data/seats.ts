import { PlusCircle, MinusCircle, UserPlus2, Download, RefreshCw } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export type PlanType = "Enterprise" | "Business" | "Starter";
export type SeatStatus = "Active";

export const seatStatusTone: Record<SeatStatus, StatusTone> = {
  Active: "success",
};

export const seatStats: StatCardData[] = [
  { id: "total-seats", label: "Total Seats", value: "860", icon: "Users2", iconTone: "info", trend: { direction: "up", label: "0% vs last month" } },
  { id: "assigned-seats", label: "Assigned Seats", value: "742", icon: "User", iconTone: "info", trend: { direction: "up", label: "+6% vs last month" } },
  { id: "available-seats", label: "Available Seats", value: "118", icon: "PieChart", iconTone: "info", trend: { direction: "down", label: "-12% vs last month" } },
  { id: "active-learners", label: "Active Learners", value: "623", icon: "GraduationCap", iconTone: "info", trend: { direction: "up", label: "+8% vs last month" } },
  { id: "expiring-soon", label: "Expiring Soon", value: "34", icon: "Clock", iconTone: "danger", trend: { direction: "up", label: "+21% vs last month" } },
  { id: "utilization-rate", label: "Utilization Rate", value: "86%", icon: "BarChart3", iconTone: "info", trend: { direction: "up", label: "+5% vs last month" } },
];

export interface DepartmentSeatAllocation {
  id: string;
  department: string;
  allocatedSeats: number;
  activeLearners: number;
  available: number;
  utilization: number;
  planType: PlanType;
  renewalDate: string;
  status: SeatStatus;
}

export const departmentSeatAllocations: DepartmentSeatAllocation[] = [
  { id: "1", department: "Engineering", allocatedSeats: 200, activeLearners: 178, available: 22, utilization: 89, planType: "Enterprise", renewalDate: "Dec 31, 2024", status: "Active" },
  { id: "2", department: "Sales", allocatedSeats: 120, activeLearners: 98, available: 22, utilization: 82, planType: "Business", renewalDate: "Nov 15, 2024", status: "Active" },
  { id: "3", department: "HR", allocatedSeats: 80, activeLearners: 65, available: 15, utilization: 81, planType: "Business", renewalDate: "Jan 10, 2025", status: "Active" },
  { id: "4", department: "Finance", allocatedSeats: 70, activeLearners: 58, available: 12, utilization: 83, planType: "Business", renewalDate: "Dec 20, 2024", status: "Active" },
  { id: "5", department: "Operations", allocatedSeats: 100, activeLearners: 76, available: 24, utilization: 76, planType: "Business", renewalDate: "Jan 05, 2025", status: "Active" },
  { id: "6", department: "Customer Success", allocatedSeats: 90, activeLearners: 81, available: 9, utilization: 90, planType: "Enterprise", renewalDate: "Nov 30, 2024", status: "Active" },
  { id: "7", department: "Product", allocatedSeats: 110, activeLearners: 97, available: 13, utilization: 88, planType: "Enterprise", renewalDate: "Dec 18, 2024", status: "Active" },
  { id: "8", department: "Marketing", allocatedSeats: 90, activeLearners: 72, available: 18, utilization: 80, planType: "Business", renewalDate: "Jan 22, 2025", status: "Active" },
];

export const seatUtilizationDistribution: LegendDatum[] = [
  { id: "assigned", label: "Assigned", value: 742, percent: 86, color: "#2563eb" },
  { id: "available", label: "Available", value: 118, percent: 14, color: "#cbd5e1" },
];

export const recentAllocationUpdates: FeedItem[] = [
  { id: "au-1", title: "12 seats assigned to Engineering", subtitle: "by Sarah Khan", icon: PlusCircle, iconTone: "info", meta: "2 hours ago" },
  { id: "au-2", title: "5 seats assigned to Marketing", subtitle: "by Ayesha Rahman", icon: PlusCircle, iconTone: "info", meta: "6 hours ago" },
  { id: "au-3", title: "8 seats revoked from Sales", subtitle: "by HR Manager", icon: MinusCircle, iconTone: "danger", meta: "1 day ago" },
  { id: "au-4", title: "20 seats assigned to Product", subtitle: "by Rahim Uddin", icon: PlusCircle, iconTone: "info", meta: "2 days ago" },
  { id: "au-5", title: "10 seats assigned to Operations", subtitle: "by HR Manager", icon: PlusCircle, iconTone: "info", meta: "3 days ago" },
];

export type SeatRequestStatus = "New" | "Pending";

export const seatRequestStatusTone: Record<SeatRequestStatus, StatusTone> = {
  New: "info",
  Pending: "warning",
};

export const pendingSeatRequests: FeedItem[] = [
  { id: "sr-1", title: "15 seats requested", subtitle: "Engineering Department", icon: UserPlus2, iconTone: "warning", badge: { label: "New", tone: "info" }, meta: "4 hours ago" },
  { id: "sr-2", title: "10 seats requested", subtitle: "Customer Success", icon: UserPlus2, iconTone: "warning", badge: { label: "New", tone: "info" }, meta: "1 day ago" },
  { id: "sr-3", title: "5 seats requested", subtitle: "Sales Department", icon: UserPlus2, iconTone: "warning", badge: { label: "Pending", tone: "warning" }, meta: "2 days ago" },
];

export const departmentUsageTrendLabels = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
export const departmentUsageTrendBars = [
  { id: "assigned-seats", label: "Assigned Seats", color: "#2563eb", values: [580, 480, 620, 680, 700, 860] },
  { id: "active-learners", label: "Active Learners", color: "#93c5fd", values: [420, 460, 560, 600, 780, 740] },
];

export type RenewalOverviewStatus = "On Track";

export const renewalOverviewStatusTone: Record<RenewalOverviewStatus, StatusTone> = {
  "On Track": "success",
};

export interface RenewalOverviewRow {
  planType: string;
  totalSeats: number;
  renewalDate: string | null;
  daysLeft: string | null;
  status: RenewalOverviewStatus | null;
  isTotal?: boolean;
}

export const renewalOverview: RenewalOverviewRow[] = [
  { planType: "Enterprise", totalSeats: 400, renewalDate: "Dec 18, 2024", daysLeft: "28 days", status: "On Track" },
  { planType: "Business", totalSeats: 360, renewalDate: "Jan 15, 2025", daysLeft: "56 days", status: "On Track" },
  { planType: "Starter", totalSeats: 100, renewalDate: "Feb 28, 2025", daysLeft: "100 days", status: "On Track" },
  { planType: "Total", totalSeats: 860, renewalDate: null, daysLeft: null, status: null, isTotal: true },
];

export const seatsQuickActions: QuickAction[] = [
  { id: "sqa-1", title: "Assign Seats", subtitle: "Allocate seats to employees", icon: PlusCircle, tone: "info" },
  { id: "sqa-2", title: "Request More Seats", subtitle: "Submit a seat increase request", icon: UserPlus2, tone: "success" },
  { id: "sqa-3", title: "Export Usage Report", subtitle: "Download CSV or PDF", icon: Download, tone: "neutral" },
  { id: "sqa-4", title: "Renew Plan", subtitle: "View renewal options", icon: RefreshCw, tone: "warning" },
];
