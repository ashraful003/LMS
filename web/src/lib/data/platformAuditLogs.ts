import { AlertTriangle } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";

export type AuditSeverity = "Low" | "Medium" | "High";
export type AuditEntryStatus = "Success" | "Failed";

export const auditSeverityTone: Record<AuditSeverity, StatusTone> = {
  Low: "info",
  Medium: "warning",
  High: "danger",
};

export const auditEntryStatusTone: Record<AuditEntryStatus, StatusTone> = {
  Success: "success",
  Failed: "danger",
};

export const platformAuditStats: StatCardData[] = [
  { id: "total-events", label: "Total Events", value: "12,486", icon: "FileText", iconTone: "info", trend: { direction: "up", label: "+18%" }, helperText: "vs last 7 days" },
  { id: "security-alerts", label: "Security Alerts", value: "28", icon: "ShieldAlert", iconTone: "danger", trend: { direction: "down", label: "-36%" }, helperText: "vs last 7 days" },
  { id: "admin-actions-today", label: "Admin Actions Today", value: "214", icon: "Users", iconTone: "neutral", trend: { direction: "up", label: "+12%" }, helperText: "vs yesterday" },
  { id: "failed-login-attempts", label: "Failed Login Attempts", value: "47", icon: "AlertTriangle", iconTone: "warning", trend: { direction: "down", label: "-24%" }, helperText: "vs last 7 days" },
  { id: "data-export-events", label: "Data Export Events", value: "19", icon: "Download", iconTone: "neutral", trend: { direction: "up", label: "+73%" }, helperText: "vs last 7 days" },
];

export interface PlatformAuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  organization: string;
  action: string;
  category: string;
  ipAddress: string;
  severity: AuditSeverity;
  status: AuditEntryStatus;
}

export const TOTAL_AUDIT_ENTRIES = 1248;

export const platformAuditLogEntries: PlatformAuditLogEntry[] = [
  { id: "al-1", timestamp: "Nov 16, 2024 10:24:18", user: "Sarah Khan", organization: "Acme Corp", action: "User login (SSO)", category: "Authentication", ipAddress: "203.0.113.24", severity: "Low", status: "Success" },
  { id: "al-2", timestamp: "Nov 16, 2024 09:42:07", user: "Daniel Kim", organization: "GlobalTech", action: "Updated branding", category: "Tenant Settings", ipAddress: "198.51.100.12", severity: "Medium", status: "Success" },
  { id: "al-3", timestamp: "Nov 16, 2024 08:17:32", user: "Priya Sharma", organization: "InnovateSoft", action: "Added seats (25)", category: "Seat Management", ipAddress: "192.0.2.56", severity: "Medium", status: "Success" },
  { id: "al-4", timestamp: "Nov 15, 2024 21:03:11", user: "Aisha Rahman", organization: "CareWell Health", action: "Exported user report", category: "Reporting", ipAddress: "203.0.113.77", severity: "Low", status: "Success" },
  { id: "al-5", timestamp: "Nov 15, 2024 18:41:55", user: "James Wilson", organization: "BrightLearn", action: "User suspended", category: "User Management", ipAddress: "198.51.100.91", severity: "High", status: "Success" },
  { id: "al-6", timestamp: "Nov 15, 2024 16:27:18", user: "System", organization: "Platform", action: "Failed login attempt", category: "Security", ipAddress: "203.0.113.201", severity: "High", status: "Failed" },
  { id: "al-7", timestamp: "Nov 15, 2024 14:12:06", user: "Michael Chen", organization: "NextStep Ltd.", action: "SSO configuration", category: "Security", ipAddress: "192.0.2.18", severity: "Medium", status: "Success" },
  { id: "al-8", timestamp: "Nov 15, 2024 11:09:33", user: "Sophia Lee", organization: "GlobalTech", action: "Certificate verified", category: "Content Security", ipAddress: "198.51.100.33", severity: "Low", status: "Success" },
  { id: "al-9", timestamp: "Nov 14, 2024 19:56:27", user: "Rahul Das", organization: "Apex Manufacturing", action: "Changed user role", category: "User Management", ipAddress: "203.0.113.45", severity: "Medium", status: "Success" },
  { id: "al-10", timestamp: "Nov 14, 2024 16:12:14", user: "Emma Davis", organization: "Acme Corp", action: "Deleted course", category: "Content Management", ipAddress: "198.51.100.72", severity: "High", status: "Success" },
];

export const auditEventDistribution: LegendDatum[] = [
  { id: "authentication", label: "Authentication", value: 3996, percent: 32, color: "#3b82f6" },
  { id: "user-management", label: "User Management", value: 2997, percent: 24, color: "#22c55e" },
  { id: "tenant-settings", label: "Tenant Settings", value: 1748, percent: 14, color: "#8b5cf6" },
  { id: "content-management", label: "Content Management", value: 1498, percent: 12, color: "#f59e0b" },
  { id: "reporting", label: "Reporting", value: 1249, percent: 10, color: "#06b6d4" },
  { id: "security", label: "Security", value: 749, percent: 6, color: "#ef4444" },
  { id: "others", label: "Others", value: 250, percent: 2, color: "#94a3b8" },
];

export const recentCriticalEvents: FeedItem[] = [
  { id: "rce-1", title: "Multiple failed login attempts", subtitle: "203.0.113.201", meta: "18 min ago", icon: AlertTriangle, iconTone: "danger" },
  { id: "rce-2", title: "Suspicious login from new location", subtitle: "daniel@globaltech.com", meta: "42 min ago", icon: AlertTriangle, iconTone: "danger" },
  { id: "rce-3", title: "Mass user export detected", subtitle: "Apex Manufacturing", meta: "2 hours ago", icon: AlertTriangle, iconTone: "danger" },
  { id: "rce-4", title: "Unauthorized access attempt", subtitle: "198.51.100.91", meta: "5 hours ago", icon: AlertTriangle, iconTone: "danger" },
  { id: "rce-5", title: "Admin role changed", subtitle: "rahul@apexmfg.com", meta: "6 hours ago", icon: AlertTriangle, iconTone: "danger" },
];

export interface RecentLoginActivityRow {
  id: string;
  time: string;
  user: string;
  organization: string;
  ipAddress: string;
  status: AuditEntryStatus;
}

export const recentLoginActivity: RecentLoginActivityRow[] = [
  { id: "rla-1", time: "12 min ago", user: "Sarah Khan", organization: "Acme Corp", ipAddress: "203.0.113.24", status: "Success" },
  { id: "rla-2", time: "28 min ago", user: "Daniel Kim", organization: "GlobalTech", ipAddress: "198.51.100.12", status: "Success" },
  { id: "rla-3", time: "1 hour ago", user: "Aisha Rahman", organization: "CareWell Health", ipAddress: "203.0.113.77", status: "Success" },
  { id: "rla-4", time: "2 hours ago", user: "Michael Chen", organization: "NextStep Ltd.", ipAddress: "192.0.2.18", status: "Success" },
  { id: "rla-5", time: "3 hours ago", user: "Emma Davis", organization: "Acme Corp", ipAddress: "198.51.100.72", status: "Failed" },
];

export interface SuspiciousActivityRow {
  id: string;
  time: string;
  event: string;
  detailsTitle: string;
  detailsSubtitle: string;
}

export const suspiciousActivity: SuspiciousActivityRow[] = [
  { id: "sa-1", time: "18 min ago", event: "Multiple failed logins", detailsTitle: "5 attempts from 203.0.113.201", detailsSubtitle: "" },
  { id: "sa-2", time: "42 min ago", event: "New location login", detailsTitle: "daniel@globaltech.com", detailsSubtitle: "From Tokyo, Japan" },
  { id: "sa-3", time: "3 hours ago", event: "Unusual data export", detailsTitle: "Large export (1,024 records)", detailsSubtitle: "" },
  { id: "sa-4", time: "5 hours ago", event: "Unknown IP access", detailsTitle: "198.51.100.91", detailsSubtitle: "Attempted admin access" },
  { id: "sa-5", time: "7 hours ago", event: "Off-hours activity", detailsTitle: "Login at 02:14 AM", detailsSubtitle: "sophia@globaltech.com" },
];

export type ComplianceItemStatus = "Compliant" | "Active" | "Healthy" | "Up to date";

export const complianceItemStatusTone: Record<ComplianceItemStatus, StatusTone> = {
  Compliant: "success",
  Active: "success",
  Healthy: "success",
  "Up to date": "success",
};

export interface ComplianceSnapshotItem {
  id: string;
  icon: string;
  title: string;
  value: string;
  subtitle: string;
  status: ComplianceItemStatus;
}

export const complianceSnapshot: ComplianceSnapshotItem[] = [
  { id: "cs-1", icon: "Database", title: "Audit Log Retention", value: "365 days", subtitle: "retention period", status: "Compliant" },
  { id: "cs-2", icon: "FileText", title: "Data Export Monitoring", value: "19 events", subtitle: "in last 7 days", status: "Active" },
  { id: "cs-3", icon: "ShieldCheck", title: "Security Event Coverage", value: "100%", subtitle: "All critical events logged", status: "Healthy" },
  { id: "cs-4", icon: "Clock", title: "Last Audit Review", value: "Nov 1, 2024", subtitle: "By System", status: "Up to date" },
];
