import { Megaphone, CalendarClock, FileEdit, Award, BarChart3 } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";
import type { LineSeries } from "@/components/charts/MultiLineChart";
import type { RankedTableRow } from "@/components/tables/RankedTableCard";
import type { ScheduledItem } from "@/components/tables/UpcomingScheduledCard";

export type AnnouncementChannel = "Email" | "Email + In-App" | "In-App";
export type AnnouncementStatus = "Published" | "Scheduled" | "Expired";

export interface Announcement {
  id: string;
  title: string;
  audience: string;
  channel: AnnouncementChannel;
  publishDate: string;
  status: AnnouncementStatus;
  engagement: number;
}

export const announcementStatusTone: Record<AnnouncementStatus, StatusTone> = {
  Published: "success",
  Scheduled: "info",
  Expired: "danger",
};

export const announcementStats: StatCardData[] = [
  { id: "total-announcements", label: "Total Announcements", value: "84", icon: "Megaphone", iconTone: "info", trend: { direction: "up", label: "+12% from last month" } },
  { id: "published", label: "Published", value: "62", icon: "CheckCircle2", iconTone: "success", trend: { direction: "up", label: "+18% " }, helperText: "vs previous period" },
  { id: "scheduled", label: "Scheduled", value: "10", icon: "CalendarClock", iconTone: "info", trend: { direction: "up", label: "+25% " }, helperText: "vs previous period" },
  { id: "drafts", label: "Drafts", value: "7", icon: "FileEdit", iconTone: "neutral", trend: { direction: "down", label: "-13% " }, helperText: "vs previous period" },
  { id: "target-reach", label: "Target Reach", value: "860", icon: "Users", iconTone: "neutral", trend: { direction: "up", label: "+0% " }, helperText: "employees" },
  { id: "open-rate", label: "Open Rate", value: "72%", icon: "Mail", iconTone: "info", trend: { direction: "up", label: "+8% " }, helperText: "vs previous period" },
];

export const announcements: Announcement[] = [
  { id: "1", title: "Quarterly Learning Town Hall", audience: "All Employees", channel: "Email", publishDate: "Jan 28, 2025", status: "Published", engagement: 78 },
  { id: "2", title: "New Cybersecurity Awareness Course Launch", audience: "All Employees", channel: "Email + In-App", publishDate: "Jan 20, 2025", status: "Published", engagement: 65 },
  { id: "3", title: "Mandatory Compliance Deadline Reminder", audience: "Targeted (Compliance)", channel: "Email", publishDate: "Jan 15, 2025", status: "Published", engagement: 82 },
  { id: "4", title: "Trainer Spotlight: Sarah Khan", audience: "All Employees", channel: "In-App", publishDate: "Jan 10, 2025", status: "Published", engagement: 70 },
  { id: "5", title: "Leadership Development Cohort Open", audience: "Managers", channel: "Email + In-App", publishDate: "Feb 05, 2025", status: "Scheduled", engagement: 0 },
  { id: "6", title: "Workplace Safety Week Campaign", audience: "All Employees", channel: "In-App", publishDate: "Jan 05, 2025", status: "Expired", engagement: 56 },
];

export const announcementTypeDistribution: LegendDatum[] = [
  { id: "course-launch", label: "Course Launch", value: 24, percent: 28, color: "#3b82f6" },
  { id: "reminder", label: "Reminder", value: 18, percent: 22, color: "#22c55e" },
  { id: "event", label: "Event", value: 15, percent: 18, color: "#f59e0b" },
  { id: "policy-update", label: "Policy Update", value: 10, percent: 12, color: "#8b5cf6" },
  { id: "recognition", label: "Recognition", value: 8, percent: 10, color: "#ec4899" },
  { id: "general-notice", label: "General Notice", value: 8, percent: 10, color: "#94a3b8" },
];

export const recentAnnouncementUpdates: FeedItem[] = [
  { id: "au-1", title: "Quarterly Learning Town Hall", subtitle: "Published by Sarah Khan", meta: "2 hours ago", icon: Megaphone, iconTone: "success" },
  { id: "au-2", title: "New Cybersecurity Awareness Course", subtitle: "Published by Tanvir Ahmed", meta: "5 hours ago", icon: Megaphone, iconTone: "success" },
  { id: "au-3", title: "Leadership Development Cohort Open", subtitle: "Scheduled by Meher Afroz", meta: "1 day ago", icon: CalendarClock, iconTone: "info" },
  { id: "au-4", title: "Mandatory Compliance Reminder", subtitle: "Updated by Rohan Das", meta: "2 days ago", icon: FileEdit, iconTone: "success" },
  { id: "au-5", title: "Trainer Spotlight: Sarah Khan", subtitle: "Published by Imran Hossain", meta: "3 days ago", icon: Award, iconTone: "warning" },
];

export const upcomingScheduledAnnouncements: ScheduledItem[] = [
  { date: "Feb 05, 2025", title: "Leadership Development Cohort Open", audience: "Managers" },
  { date: "Feb 12, 2025", title: "Black History Month Spotlight", audience: "All Employees" },
  { date: "Feb 20, 2025", title: "New AI for Work Course", audience: "All Employees" },
  { date: "Feb 28, 2025", title: "Monthly Learning Digest", audience: "All Employees" },
  { date: "Mar 03, 2025", title: "Q1 Skills Challenge", audience: "All Employees" },
];

export const engagementTrendLabels = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];

export const engagementTrendSeries: LineSeries[] = [
  { id: "open-rate", label: "Open Rate", color: "#3b82f6", values: [58, 62, 68, 71, 69, 72], showValues: true },
  { id: "click-rate", label: "Click Rate", color: "#22c55e", values: [24, 28, 32, 36, 34, 38], showValues: true },
];

export const topPerformingAnnouncements: RankedTableRow[] = [
  { rank: 1, label: "Mandatory Compliance Deadline Reminder", value: "82%" },
  { rank: 2, label: "Quarterly Learning Town Hall", value: "78%" },
  { rank: 3, label: "Trainer Spotlight: Sarah Khan", value: "70%" },
  { rank: 4, label: "New Cybersecurity Course Launch", value: "65%" },
  { rank: 5, label: "Workplace Safety Week Campaign", value: "56%" },
];

export const announcementQuickActions: QuickAction[] = [
  { id: "anqa-1", title: "Create Announcement", subtitle: "Write and publish a new announcement", icon: Megaphone, tone: "info" },
  { id: "anqa-2", title: "Schedule Announcement", subtitle: "Set date and time for future delivery", icon: CalendarClock, tone: "success" },
  { id: "anqa-3", title: "Manage Templates", subtitle: "Use and edit saved templates", icon: FileEdit, tone: "warning" },
  { id: "anqa-4", title: "View Analytics", subtitle: "Track engagement and performance", icon: BarChart3, tone: "neutral" },
];
