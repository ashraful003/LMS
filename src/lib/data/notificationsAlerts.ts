import {
  AlertTriangle,
  Mail,
  CheckCircle2,
  Headset,
  PlaySquare,
  FileText,
  Building2,
  Download,
  KeyRound,
  Megaphone,
  ShieldAlert,
  Settings as SettingsIcon,
  Plus,
  MessageSquare,
  Bell as BellIcon,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export const notificationsAlertsStats: StatCardData[] = [
  { id: "total-notifications", label: "Total Notifications", value: "1,842", icon: "Bell", iconTone: "info", trend: { direction: "up", label: "+12%" }, helperText: "vs last 7 days" },
  { id: "unread-alerts", label: "Unread Alerts", value: "286", icon: "Mail", iconTone: "info", trend: { direction: "down", label: "-28%" }, helperText: "vs last 7 days" },
  { id: "critical-incidents", label: "Critical Incidents", value: "18", icon: "AlertTriangle", iconTone: "danger", trend: { direction: "down", label: "-40%" }, helperText: "vs last 7 days" },
  { id: "approval-requests", label: "Approval Requests", value: "42", icon: "FileText", iconTone: "info", trend: { direction: "up", label: "+24%" }, helperText: "vs last 7 days" },
  { id: "resolved-today", label: "Resolved Today", value: "67", icon: "CheckCircle2", iconTone: "success", trend: { direction: "up", label: "+52%" }, helperText: "vs yesterday" },
];

export type NotificationCategory = "Security" | "Subscription" | "Approval" | "Support" | "Transcoding" | "Infrastructure" | "Reports" | "Organization" | "Data Export";

export const notificationCategoryIcon: Record<NotificationCategory, LucideIcon> = {
  Security: AlertTriangle,
  Subscription: Mail,
  Approval: CheckCircle2,
  Support: Headset,
  Transcoding: PlaySquare,
  Infrastructure: AlertTriangle,
  Reports: FileText,
  Organization: Building2,
  "Data Export": Download,
};

export const notificationCategoryTone: Record<NotificationCategory, StatusTone> = {
  Security: "danger",
  Subscription: "info",
  Approval: "success",
  Support: "neutral",
  Transcoding: "info",
  Infrastructure: "danger",
  Reports: "info",
  Organization: "success",
  "Data Export": "info",
};

export type NotificationPriority = "Critical" | "High" | "Medium" | "Low";

export const notificationPriorityTone: Record<NotificationPriority, StatusTone> = {
  Critical: "danger",
  High: "warning",
  Medium: "warning",
  Low: "info",
};

export type NotificationStatus = "Read" | "Unread";

export const notificationStatusTone: Record<NotificationStatus, StatusTone> = {
  Unread: "info",
  Read: "neutral",
};

export interface NotificationRow {
  id: string;
  title: string;
  category: NotificationCategory;
  organization: string;
  priority: NotificationPriority;
  time: string;
  status: NotificationStatus;
}

export const TOTAL_NOTIFICATIONS = 1842;

export const notificationRows: NotificationRow[] = [
  { id: "nt-1", title: "Multiple failed login attempts", category: "Security", organization: "Acme Corp", priority: "Critical", time: "2 min ago", status: "Unread" },
  { id: "nt-2", title: "Seat renewal reminder", category: "Subscription", organization: "GlobalTech", priority: "Medium", time: "28 min ago", status: "Unread" },
  { id: "nt-3", title: "Branding change approval", category: "Approval", organization: "CareWell Health", priority: "Low", time: "1 hour ago", status: "Read" },
  { id: "nt-4", title: "Support session escalated", category: "Support", organization: "InnovateSoft", priority: "High", time: "2 hours ago", status: "Unread" },
  { id: "nt-5", title: "Transcoding job failed", category: "Transcoding", organization: "NextStep Ltd.", priority: "High", time: "3 hours ago", status: "Read" },
  { id: "nt-6", title: "Infrastructure latency detected", category: "Infrastructure", organization: "Apex Manufacturing", priority: "Critical", time: "4 hours ago", status: "Unread" },
  { id: "nt-7", title: "Weekly usage report ready", category: "Reports", organization: "BrightLearn", priority: "Low", time: "5 hours ago", status: "Read" },
  { id: "nt-8", title: "New organization onboarded", category: "Organization", organization: "EduPartners", priority: "Low", time: "6 hours ago", status: "Read" },
  { id: "nt-9", title: "SSL certificate expiring soon", category: "Security", organization: "GlobalTech", priority: "Medium", time: "8 hours ago", status: "Unread" },
  { id: "nt-10", title: "Data export completed", category: "Data Export", organization: "Acme Corp", priority: "Low", time: "10 hours ago", status: "Read" },
];

export const notificationCategoryDistribution: LegendDatum[] = [
  { id: "security", label: "Security", value: 516, percent: 28, color: "#3b82f6" },
  { id: "subscription", label: "Subscription", value: 332, percent: 18, color: "#f59e0b" },
  { id: "approvals", label: "Approvals", value: 276, percent: 15, color: "#8b5cf6" },
  { id: "support", label: "Support", value: 221, percent: 12, color: "#22c55e" },
  { id: "infrastructure", label: "Infrastructure", value: 184, percent: 10, color: "#06b6d4" },
  { id: "reports", label: "Reports", value: 147, percent: 8, color: "#ef4444" },
  { id: "transcoding", label: "Transcoding", value: 111, percent: 6, color: "#ec4899" },
  { id: "others", label: "Others", value: 55, percent: 3, color: "#94a3b8" },
];

export const recentCriticalAlerts: FeedItem[] = [
  { id: "rca-1", title: "Multiple failed login attempts", subtitle: "Acme Corp", meta: "2 min ago", icon: AlertTriangle, iconTone: "danger" },
  { id: "rca-2", title: "Infrastructure latency detected", subtitle: "Apex Manufacturing", meta: "4 hours ago", icon: AlertTriangle, iconTone: "danger" },
  { id: "rca-3", title: "Transcoding service down", subtitle: "NextStep Ltd.", meta: "6 hours ago", icon: AlertTriangle, iconTone: "danger" },
  { id: "rca-4", title: "Suspicious API activity", subtitle: "GlobalTech", meta: "9 hours ago", icon: AlertTriangle, iconTone: "danger" },
  { id: "rca-5", title: "High error rate in content delivery", subtitle: "CareWell Health", meta: "12 hours ago", icon: AlertTriangle, iconTone: "danger" },
];

export const pendingApprovals: FeedItem[] = [
  { id: "pa-1", title: "Branding change request", subtitle: "Acme Corp", meta: "1 hour ago", icon: FileText, iconTone: "info" },
  { id: "pa-2", title: "New organization setup", subtitle: "EduPartners", meta: "3 hours ago", icon: Building2, iconTone: "success" },
  { id: "pa-3", title: "SSO configuration", subtitle: "NextStep Ltd.", meta: "1 day ago", icon: KeyRound, iconTone: "neutral" },
  { id: "pa-4", title: "Data export request", subtitle: "GlobalTech", meta: "1 day ago", icon: Download, iconTone: "info" },
];

export const notificationActivityLabels = ["Nov 3", "Nov 4", "Nov 5", "Nov 6", "Nov 7", "Nov 8", "Nov 9", "Nov 10", "Nov 11", "Nov 12", "Nov 13", "Nov 14", "Nov 15", "Nov 16"];
export const notificationActivityTotals = [92, 108, 96, 121, 105, 118, 132, 114, 126, 138, 142, 130, 148, 136];
export const notificationActivityCritical = [6, 8, 5, 10, 7, 9, 11, 8, 10, 9, 12, 8, 10, 7];
export const notificationActivityHighlightIndex = 10;

export interface DeliveryChannelRow {
  id: string;
  label: string;
  icon: LucideIcon;
  sent: number;
  delivered: number;
  successRate: number;
}

export const deliveryChannels: DeliveryChannelRow[] = [
  { id: "email", label: "Email", icon: Mail, sent: 1024, delivered: 998, successRate: 97.5 },
  { id: "in-app", label: "In-App", icon: BellIcon, sent: 642, delivered: 639, successRate: 99.5 },
  { id: "sms", label: "SMS", icon: MessageSquare, sent: 218, delivered: 201, successRate: 92.2 },
  { id: "webhook", label: "Webhook", icon: Webhook, sent: 96, delivered: 93, successRate: 96.9 },
];

export type ResolvedAlertSeverity = "High" | "Medium" | "Low";

export const resolvedAlertSeverityTone: Record<ResolvedAlertSeverity, StatusTone> = {
  High: "danger",
  Medium: "warning",
  Low: "info",
};

export interface ResolvedAlertRow {
  id: string;
  time: string;
  title: string;
  organization: string;
  severity: ResolvedAlertSeverity;
  resolution: string;
}

export const recentlyResolvedAlerts: ResolvedAlertRow[] = [
  { id: "ra-1", time: "1 hour ago", title: "Content delivery issue", organization: "BrightLearn", severity: "High", resolution: "Resolved automatically" },
  { id: "ra-2", time: "3 hours ago", title: "Database latency", organization: "GlobalTech", severity: "Medium", resolution: "Resolved by system" },
  { id: "ra-3", time: "6 hours ago", title: "API rate limit exceeded", organization: "InnovateSoft", severity: "Medium", resolution: "Resolved by admin" },
  { id: "ra-4", time: "12 hours ago", title: "Transcoding queue delay", organization: "NextStep Ltd.", severity: "Low", resolution: "Resolved automatically" },
];

export const notificationsQuickActions: QuickAction[] = [
  { id: "nqa-1", title: "Create Alert Rule", subtitle: "Set up custom alerts", icon: Plus, tone: "info", primary: true },
  { id: "nqa-2", title: "Configure Preferences", subtitle: "Manage notification settings", icon: SettingsIcon, tone: "neutral" },
  { id: "nqa-3", title: "View Incident Center", subtitle: "Browse active incidents", icon: ShieldAlert, tone: "danger" },
  { id: "nqa-4", title: "Send Announcement", subtitle: "Notify all organizations", icon: Megaphone, tone: "info" },
];

export type AlertPreferenceStatus = "Enabled" | "Disabled";

export const alertPreferenceStatusTone: Record<AlertPreferenceStatus, StatusTone> = {
  Enabled: "success",
  Disabled: "neutral",
};

export interface AlertPreferenceRow {
  id: string;
  label: string;
  icon: LucideIcon;
  status: AlertPreferenceStatus;
}

export const alertPreferencesSnapshot: AlertPreferenceRow[] = [
  { id: "aps-1", label: "Email Notifications", icon: Mail, status: "Enabled" },
  { id: "aps-2", label: "In-App Notifications", icon: BellIcon, status: "Enabled" },
  { id: "aps-3", label: "SMS Alerts", icon: MessageSquare, status: "Disabled" },
  { id: "aps-4", label: "Webhook Notifications", icon: Webhook, status: "Enabled" },
];
