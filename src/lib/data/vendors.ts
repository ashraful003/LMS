import {
  Linkedin,
  GraduationCap,
  Cloud,
  AppWindow,
  TrendingUp,
  BadgeCheck,
  Award,
  PlayCircle,
  Mic,
  Layers,
  type LucideIcon,
} from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export type VendorStatus = "Active" | "Renewal Due";

export const vendorStatusTone: Record<VendorStatus, StatusTone> = {
  Active: "success",
  "Renewal Due": "warning",
};

export const vendorIcon: Record<string, LucideIcon> = {
  "LinkedIn Learning": Linkedin,
  "Coursera for Business": GraduationCap,
  "AWS Training": Cloud,
  "Microsoft Learn": AppWindow,
  FranklinCovey: TrendingUp,
  Skillsoft: BadgeCheck,
  "HBR Learning": Award,
  "Udemy Business": PlayCircle,
  "Dale Carnegie": Mic,
  "Cornerstone OnDemand": Layers,
};

export const vendorIconTone: Record<string, StatusTone> = {
  "LinkedIn Learning": "info",
  "Coursera for Business": "success",
  "AWS Training": "warning",
  "Microsoft Learn": "info",
  FranklinCovey: "neutral",
  Skillsoft: "success",
  "HBR Learning": "danger",
  "Udemy Business": "neutral",
  "Dale Carnegie": "warning",
  "Cornerstone OnDemand": "info",
};

export interface Vendor {
  id: string;
  name: string;
  serviceType: string;
  specialization: string;
  activePrograms: number;
  contractEndDate: string;
  rating: number;
  status: VendorStatus;
}

export const vendorStats: StatCardData[] = [
  { id: "total-vendors", label: "Total Vendors", value: "28", icon: "Users2", iconTone: "success", trend: { direction: "up", label: "+12% vs last year" } },
  { id: "active-partners", label: "Active Partners", value: "22", icon: "Handshake", iconTone: "info", trend: { direction: "up", label: "+10% vs last year" } },
  { id: "ongoing-contracts", label: "Ongoing Contracts", value: "18", icon: "FileText", iconTone: "neutral", trend: { direction: "up", label: "+20% vs last year" } },
  { id: "avg-vendor-rating", label: "Avg Vendor Rating", value: "4.3 / 5", icon: "Star", iconTone: "warning", trend: { direction: "up", label: "+0.4 vs last year" } },
  { id: "programs-delivered", label: "Programs Delivered", value: "156", icon: "GraduationCap", iconTone: "info", trend: { direction: "up", label: "+28% vs last year" } },
  { id: "renewal-due-soon", label: "Renewal Due Soon", value: "6", icon: "Clock", iconTone: "danger", trend: { direction: "up", label: "+50% vs last year" } },
];

export const vendors: Vendor[] = [
  { id: "1", name: "LinkedIn Learning", serviceType: "Online Platform", specialization: "Leadership & Business", activePrograms: 12, contractEndDate: "Dec 31, 2025", rating: 4.8, status: "Active" },
  { id: "2", name: "Coursera for Business", serviceType: "Online Platform", specialization: "Technology & Data", activePrograms: 8, contractEndDate: "Mar 15, 2026", rating: 4.5, status: "Active" },
  { id: "3", name: "AWS Training", serviceType: "Certification", specialization: "Cloud & IT Infrastructure", activePrograms: 6, contractEndDate: "Nov 30, 2025", rating: 4.6, status: "Active" },
  { id: "4", name: "Microsoft Learn", serviceType: "Online Platform", specialization: "Productivity & IT", activePrograms: 9, contractEndDate: "Jan 20, 2026", rating: 4.4, status: "Active" },
  { id: "5", name: "FranklinCovey", serviceType: "Training Provider", specialization: "Leadership & Management", activePrograms: 7, contractEndDate: "Sep 15, 2025", rating: 4.2, status: "Renewal Due" },
  { id: "6", name: "Skillsoft", serviceType: "Online Platform", specialization: "Business & Compliance", activePrograms: 10, contractEndDate: "Feb 28, 2026", rating: 4.3, status: "Active" },
  { id: "7", name: "HBR Learning", serviceType: "Training Provider", specialization: "Executive Education", activePrograms: 4, contractEndDate: "Oct 10, 2025", rating: 4.7, status: "Active" },
  { id: "8", name: "Udemy Business", serviceType: "Online Platform", specialization: "Professional Skills", activePrograms: 14, contractEndDate: "Jan 31, 2026", rating: 4.1, status: "Active" },
  { id: "9", name: "Dale Carnegie", serviceType: "Training Provider", specialization: "Communication & Soft Skills", activePrograms: 5, contractEndDate: "Aug 31, 2025", rating: 4.0, status: "Renewal Due" },
  { id: "10", name: "Cornerstone OnDemand", serviceType: "LMS & Content", specialization: "Compliance & HR", activePrograms: 11, contractEndDate: "Mar 20, 2026", rating: 4.2, status: "Active" },
];

export const vendorCategoryDistribution: LegendDatum[] = [
  { id: "online-learning", label: "Online Learning", value: 10, percent: 36, color: "#3b82f6" },
  { id: "training-provider", label: "Training Provider", value: 7, percent: 25, color: "#22c55e" },
  { id: "certification", label: "Certification", value: 4, percent: 14, color: "#f59e0b" },
  { id: "lms-content", label: "LMS & Content", value: 3, percent: 11, color: "#8b5cf6" },
  { id: "consulting", label: "Consulting", value: 2, percent: 7, color: "#ef4444" },
  { id: "other", label: "Other", value: 2, percent: 7, color: "#94a3b8" },
];

export const recentVendorUpdates: FeedItem[] = [
  { id: "vu-1", title: "LinkedIn Learning", subtitle: "Added 2 new leadership courses", icon: vendorIcon["LinkedIn Learning"], iconTone: vendorIconTone["LinkedIn Learning"], meta: "2 hours ago" },
  { id: "vu-2", title: "AWS Training", subtitle: "Contract renewed for 1 year", icon: vendorIcon["AWS Training"], iconTone: vendorIconTone["AWS Training"], meta: "5 hours ago" },
  { id: "vu-3", title: "Coursera for Business", subtitle: "New Data Analytics program launched", icon: vendorIcon["Coursera for Business"], iconTone: vendorIconTone["Coursera for Business"], meta: "1 day ago" },
  { id: "vu-4", title: "FranklinCovey", subtitle: "Upcoming renewal on Sep 15, 2025", icon: vendorIcon.FranklinCovey, iconTone: vendorIconTone.FranklinCovey, meta: "1 day ago" },
  { id: "vu-5", title: "Udemy Business", subtitle: "Added 5 new technical courses", icon: vendorIcon["Udemy Business"], iconTone: vendorIconTone["Udemy Business"], meta: "2 days ago" },
  { id: "vu-6", title: "Dale Carnegie", subtitle: "Performance review completed", icon: vendorIcon["Dale Carnegie"], iconTone: vendorIconTone["Dale Carnegie"], meta: "3 days ago" },
];

export type RenewalStatus = "Due Soon" | "Upcoming";

export const renewalStatusTone: Record<RenewalStatus, StatusTone> = {
  "Due Soon": "danger",
  Upcoming: "info",
};

export interface UpcomingRenewal {
  id: string;
  vendorName: string;
  contractEndDate: string;
  daysLeft: number;
  status: RenewalStatus;
}

export const upcomingRenewals: UpcomingRenewal[] = [
  { id: "ur-1", vendorName: "Dale Carnegie", contractEndDate: "Aug 31, 2025", daysLeft: 18, status: "Due Soon" },
  { id: "ur-2", vendorName: "FranklinCovey", contractEndDate: "Sep 15, 2025", daysLeft: 33, status: "Due Soon" },
  { id: "ur-3", vendorName: "HBR Learning", contractEndDate: "Oct 10, 2025", daysLeft: 58, status: "Upcoming" },
  { id: "ur-4", vendorName: "AWS Training", contractEndDate: "Nov 30, 2025", daysLeft: 109, status: "Upcoming" },
  { id: "ur-5", vendorName: "LinkedIn Learning", contractEndDate: "Dec 31, 2025", daysLeft: 140, status: "Upcoming" },
];

export interface TopPerformingVendor {
  id: string;
  vendorName: string;
  avgRating: number;
  programs: number;
  learners: number;
}

export const topPerformingVendors: TopPerformingVendor[] = [
  { id: "tpv-1", vendorName: "LinkedIn Learning", avgRating: 4.8, programs: 12, learners: 1240 },
  { id: "tpv-2", vendorName: "HBR Learning", avgRating: 4.7, programs: 4, learners: 620 },
  { id: "tpv-3", vendorName: "AWS Training", avgRating: 4.6, programs: 6, learners: 540 },
  { id: "tpv-4", vendorName: "Coursera for Business", avgRating: 4.5, programs: 8, learners: 980 },
  { id: "tpv-5", vendorName: "Microsoft Learn", avgRating: 4.4, programs: 9, learners: 860 },
];

export const vendorSpendMonthlyLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const vendorSpendMonthly: { label: string; value: number }[] = [
  { label: "Jan", value: 4800 }, { label: "Feb", value: 5100 }, { label: "Mar", value: 5400 },
  { label: "Apr", value: 5000 }, { label: "May", value: 5600 }, { label: "Jun", value: 6100 },
  { label: "Jul", value: 5800 }, { label: "Aug", value: 6300 }, { label: "Sep", value: 5900 },
  { label: "Oct", value: 6700 }, { label: "Nov", value: 5300 }, { label: "Dec", value: 5300 },
];

export const vendorQuickActions: QuickAction[] = [
  { id: "vqa-1", title: "Add Vendor", subtitle: "Register new vendor", icon: BadgeCheck, tone: "success" },
  { id: "vqa-2", title: "Create Contract", subtitle: "Set up agreement", icon: TrendingUp, tone: "info" },
  { id: "vqa-3", title: "Review Performance", subtitle: "View vendor analytics", icon: Layers, tone: "neutral" },
  { id: "vqa-4", title: "Download Report", subtitle: "Export vendor data", icon: Award, tone: "warning" },
];
