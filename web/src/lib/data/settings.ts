import {
  Bell,
  ShieldCheck,
  Mail,
  MessageSquare,
  Video,
  Linkedin,
  Cloud,
  AppWindow,
  CalendarClock,
  Users2,
  BarChart3,
  Save,
  Send,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export const settingsStats: StatCardData[] = [
  { id: "active-integrations", label: "Active Integrations", value: "8", icon: "Plug", iconTone: "info", trend: { direction: "up", label: "+2 vs previous period" } },
  { id: "security-policies", label: "Security Policies", value: "6", icon: "ShieldCheck", iconTone: "success", trend: { direction: "up", label: "+0 vs previous period" } },
  { id: "notification-rules", label: "Notification Rules", value: "12", icon: "Bell", iconTone: "info", trend: { direction: "up", label: "+4 vs previous period" } },
  { id: "custom-branding", label: "Custom Branding", value: "Enabled", icon: "Palette", iconTone: "neutral", helperText: "Your brand is active" },
  { id: "sso-status", label: "SSO Status", value: "Active", icon: "KeyRound", iconTone: "info", helperText: "SAML 2.0 configured" },
  { id: "compliance-status", label: "Compliance Status", value: "Healthy", icon: "ShieldCheck", iconTone: "success", helperText: "All requirements met" },
];

export const complianceSnapshot: (LegendDatum & { score: number })[] = [
  { id: "training-completion", label: "Training Completion", value: 95, percent: 22, score: 95, color: "#3b82f6" },
  { id: "policy-acknowledgment", label: "Policy Acknowledgment", value: 92, percent: 20, score: 92, color: "#06b6d4" },
  { id: "required-certifications", label: "Required Certifications", value: 88, percent: 18, score: 88, color: "#1d4ed8" },
  { id: "access-security", label: "Access & Security", value: 90, percent: 20, score: 90, color: "#f97316" },
  { id: "data-governance", label: "Data Governance", value: 93, percent: 20, score: 93, color: "#8b5cf6" },
];

export interface ConnectedApp {
  id: string;
  name: string;
  icon: typeof Mail;
  iconTone: StatusTone;
  connected: boolean;
}

export const connectedApps: ConnectedApp[] = [
  { id: "ms365", name: "Microsoft 365", icon: AppWindow, iconTone: "info", connected: true },
  { id: "gworkspace", name: "Google Workspace", icon: Mail, iconTone: "danger", connected: true },
  { id: "slack", name: "Slack", icon: MessageSquare, iconTone: "warning", connected: true },
  { id: "zoom", name: "Zoom", icon: Video, iconTone: "info", connected: true },
  { id: "linkedin-learning", name: "LinkedIn Learning", icon: Linkedin, iconTone: "info", connected: false },
  { id: "salesforce", name: "Salesforce", icon: Cloud, iconTone: "info", connected: false },
];

export interface NotificationRule {
  id: string;
  icon: typeof Mail;
  label: string;
  description: string;
  defaultChecked: boolean;
}

export const notificationRules: NotificationRule[] = [
  { id: "email-alerts", icon: Mail, label: "Email alerts", description: "Receive important updates via email", defaultChecked: true },
  { id: "in-app-notifications", icon: Bell, label: "In-app notifications", description: "Show notifications in the platform", defaultChecked: true },
  { id: "compliance-reminders", icon: ShieldCheck, label: "Compliance reminders", description: "Remind about pending compliance", defaultChecked: true },
  { id: "session-reminders", icon: CalendarClock, label: "Session reminders", description: "Notify before upcoming sessions", defaultChecked: true },
  { id: "manager-approval-alerts", icon: Users2, label: "Manager approval alerts", description: "Alert managers for pending approvals", defaultChecked: true },
  { id: "weekly-learning-summary", icon: BarChart3, label: "Weekly learning summary", description: "Send weekly learning progress report", defaultChecked: true },
];

export interface ConfigActivity {
  dateTime: string;
  action: string;
  changedBy: string;
  status: "Success" | "Info";
}

export const recentConfigActivity: ConfigActivity[] = [
  { dateTime: "Jan 28, 2025 10:24 AM", action: "Updated notification settings", changedBy: "Sarah Khan", status: "Success" },
  { dateTime: "Jan 27, 2025 03:15 PM", action: "Enabled MFA for all users", changedBy: "Tanvir Ahmed", status: "Success" },
  { dateTime: "Jan 25, 2025 11:08 AM", action: "Updated brand logo", changedBy: "Meher Afroz", status: "Success" },
  { dateTime: "Jan 23, 2025 04:30 PM", action: "Configured SSO (SAML)", changedBy: "Rohan Das", status: "Success" },
  { dateTime: "Jan 20, 2025 09:12 AM", action: "Updated data retention policy", changedBy: "Aminul Hasan", status: "Info" },
];

export const settingsQuickActions: QuickAction[] = [
  { id: "sqa-1", title: "Save Changes", subtitle: "Apply your settings", icon: Save, tone: "info" },
  { id: "sqa-2", title: "Test Notifications", subtitle: "Send a test email", icon: Send, tone: "success" },
  { id: "sqa-3", title: "Reset to Default", subtitle: "Restore system defaults", icon: RotateCcw, tone: "warning" },
  { id: "sqa-4", title: "Run Security Check", subtitle: "Validate configuration", icon: ShieldAlert, tone: "neutral" },
];
