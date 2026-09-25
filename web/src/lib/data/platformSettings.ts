import { Save, RotateCcw, ShieldAlert, Send } from "lucide-react";
import type { StatCardData, StatusTone } from "@/lib/types";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export const platformSettingsStats: StatCardData[] = [
  { id: "active-integrations", label: "Active Integrations", value: "8", icon: "Puzzle", iconTone: "info", trend: { direction: "up", label: "+33%" }, helperText: "vs. last 30 days" },
  { id: "security-policies-enabled", label: "Security Policies Enabled", value: "6", icon: "ShieldCheck", iconTone: "success", trend: { direction: "up", label: "+20%" }, helperText: "of 8 available" },
  { id: "notification-rules", label: "Notification Rules", value: "12", icon: "Bell", iconTone: "info", trend: { direction: "up", label: "+50%" }, helperText: "vs. last 30 days" },
  { id: "platform-regions", label: "Platform Regions", value: "3", icon: "Globe", iconTone: "neutral", helperText: "2 active · 1 in preparation" },
];

export type IntegrationStatusTone = Extract<StatusTone, "success" | "info">;

export interface IntegrationRow {
  id: string;
  label: string;
  statusText: string;
  statusTone: IntegrationStatusTone;
  actionLabel: string;
}

export const integrationsApi: IntegrationRow[] = [
  { id: "api-keys", label: "API Keys", statusText: "3 active keys", statusTone: "success", actionLabel: "Manage" },
  { id: "webhook-status", label: "Webhook Status", statusText: "Active", statusTone: "success", actionLabel: "Manage" },
  { id: "lms-integrations", label: "LMS Integrations", statusText: "2 connected", statusTone: "success", actionLabel: "Configure" },
  { id: "storage-provider", label: "Storage Provider", statusText: "AWS S3 (us-east-1)", statusTone: "info", actionLabel: "Configure" },
  { id: "video-cdn-provider", label: "Video/CDN Provider", statusText: "Cloudflare Stream", statusTone: "info", actionLabel: "Configure" },
  { id: "analytics-integration", label: "Analytics Integration", statusText: "Connected", statusTone: "success", actionLabel: "Configure" },
];

export type BillingRowKind = "text" | "badge" | "button";

export interface BillingComplianceRow {
  id: string;
  label: string;
  kind: BillingRowKind;
  value: string;
  tone?: StatusTone;
  buttonLabel?: string;
}

export const billingCompliance: BillingComplianceRow[] = [
  { id: "current-plan", label: "Current Plan", kind: "button", value: "Enterprise", buttonLabel: "View Plan" },
  { id: "billing-cycle", label: "Billing Cycle", kind: "text", value: "Annual" },
  { id: "next-invoice-date", label: "Next Invoice Date", kind: "button", value: "Feb 15, 2025", buttonLabel: "View Invoices" },
  { id: "gdpr-compliance", label: "GDPR Compliance", kind: "badge", value: "Compliant", tone: "success" },
  { id: "soc2-type-ii", label: "SOC 2 Type II", kind: "badge", value: "Certified", tone: "success" },
  { id: "data-region-status", label: "Data Region Status", kind: "button", value: "2 active / 1 planned", buttonLabel: "Manage" },
];

export interface PlatformConfigActivityRow {
  id: string;
  time: string;
  user: string;
  action: string;
  details: string;
}

export const platformSettingsQuickActions: QuickAction[] = [
  { id: "psqa-1", title: "Save Changes", subtitle: "Apply all configuration changes", icon: Save, tone: "info", primary: true },
  { id: "psqa-2", title: "Reset to Default", subtitle: "Revert to system defaults", icon: RotateCcw, tone: "neutral" },
  { id: "psqa-3", title: "Run Security Check", subtitle: "Scan for security issues", icon: ShieldAlert, tone: "danger" },
  { id: "psqa-4", title: "Test Notifications", subtitle: "Send a test notification", icon: Send, tone: "info" },
];

export const platformConfigActivity: PlatformConfigActivityRow[] = [
  { id: "pca-1", time: "28 minutes ago", user: "Sarah Khan", action: "Updated setting", details: "Notification digest changed to Weekly" },
  { id: "pca-2", time: "2 hours ago", user: "Daniel Kim", action: "Enabled feature", details: "SSO/SAML enabled" },
  { id: "pca-3", time: "4 hours ago", user: "Aisha Rahman", action: "Updated setting", details: "Password policy changed to Strong" },
  { id: "pca-4", time: "6 hours ago", user: "Rahul Das", action: "Added integration", details: "Connected Cloudflare Stream" },
  { id: "pca-5", time: "1 day ago", user: "Emma Davis", action: "Updated setting", details: "Platform name updated" },
];
