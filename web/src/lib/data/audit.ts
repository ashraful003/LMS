import { Database, ShieldCheck, Cloud, Clock, FilePlus2, Download, Share2, AlertTriangle, type LucideIcon } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export type Severity = "Low" | "Medium" | "High";
export type AuditStatus = "Success" | "Failed";
export type ExportStatus = "Completed" | "Processing" | "Failed";
export type ScheduleStatus = "Active" | "Paused";

export const severityTone: Record<Severity, StatusTone> = {
  Low: "success",
  Medium: "warning",
  High: "danger",
};

export const auditStatusTone: Record<AuditStatus, StatusTone> = {
  Success: "success",
  Failed: "danger",
};

export const exportStatusTone: Record<ExportStatus, StatusTone> = {
  Completed: "success",
  Processing: "info",
  Failed: "danger",
};

export const scheduleStatusTone: Record<ScheduleStatus, StatusTone> = {
  Active: "success",
  Paused: "warning",
};

export const auditStats: StatCardData[] = [
  { id: "total-audit-events", label: "Total Audit Events", value: "12,480", icon: "FileText", iconTone: "info", trend: { direction: "up", label: "+18% vs last month" } },
  { id: "export-jobs-month", label: "Export Jobs This Month", value: "164", icon: "Download", iconTone: "info", trend: { direction: "up", label: "+12% vs last month" } },
  { id: "flagged-activities", label: "Flagged Activities", value: "28", icon: "AlertTriangle", iconTone: "danger", trend: { direction: "up", label: "+40% vs last month" } },
  { id: "compliance-evidence-records", label: "Compliance Evidence Records", value: "2,840", icon: "ShieldCheck", iconTone: "info", trend: { direction: "up", label: "+25% vs last month" } },
  { id: "scheduled-reports", label: "Scheduled Reports", value: "12", icon: "Calendar", iconTone: "info", trend: { direction: "up", label: "+33% vs last month" } },
  { id: "data-retention-health", label: "Data Retention Health", value: "98%", icon: "Heart", iconTone: "success", trend: { direction: "up", label: "+2% vs last month" } },
];

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  department: string;
  module: string;
  action: string;
  target: string;
  severity: Severity;
  status: AuditStatus;
}

export const auditLogs: AuditLogEntry[] = [
  { id: "1", timestamp: "Oct 10, 2025 10:24 AM", user: "Rahim Uddin", department: "Marketing", module: "Compliance", action: "Policy Updated", target: "Code of Conduct", severity: "Medium", status: "Success" },
  { id: "2", timestamp: "Oct 10, 2025 09:18 AM", user: "Sarah Khan", department: "Sales", module: "Courses", action: "Course Approved", target: "Leadership 101", severity: "Low", status: "Success" },
  { id: "3", timestamp: "Oct 9, 2025 04:32 PM", user: "Tanvir Ahmed", department: "Content", module: "Learning Plans", action: "Learner Imported", target: "Bulk Import (120)", severity: "Low", status: "Success" },
  { id: "4", timestamp: "Oct 9, 2025 02:11 PM", user: "Nusrat Jahan", department: "Finance", module: "Certificates", action: "Certificate Issued", target: "Ayesha Rahman", severity: "Low", status: "Success" },
  { id: "5", timestamp: "Oct 9, 2025 11:05 AM", user: "Kevin Chen", department: "IT", module: "Access Control", action: "Role Changed", target: "John Smith", severity: "Medium", status: "Success" },
  { id: "6", timestamp: "Oct 8, 2025 08:47 PM", user: "Fatima Noor", department: "HR", module: "Authentication", action: "Login Failed", target: "unknown@domain.com", severity: "High", status: "Failed" },
  { id: "7", timestamp: "Oct 8, 2025 03:14 PM", user: "Mohammad Ali", department: "Learning", module: "Assessments", action: "Assessment Deleted", target: "Q3 Skills Check", severity: "Medium", status: "Success" },
  { id: "8", timestamp: "Oct 7, 2025 01:22 PM", user: "Ayesha Rahman", department: "Marketing", module: "Enrollments", action: "User Enrolled", target: "Digital Marketing", severity: "Low", status: "Success" },
];

export const auditCategoryDistribution: LegendDatum[] = [
  { id: "user-actions", label: "User Actions", value: 3994, percent: 32, color: "#3b82f6" },
  { id: "learning-content", label: "Learning Content", value: 2995, percent: 24, color: "#22c55e" },
  { id: "compliance", label: "Compliance", value: 1996, percent: 16, color: "#f59e0b" },
  { id: "access-control", label: "Access Control", value: 1497, percent: 12, color: "#8b5cf6" },
  { id: "imports-exports", label: "Imports/Exports", value: 1248, percent: 10, color: "#ef4444" },
  { id: "other", label: "Other", value: 750, percent: 6, color: "#94a3b8" },
];

export interface ExportJob {
  id: string;
  fileName: string;
  format: string;
  initiatedBy: string;
  status: ExportStatus;
  time: string;
}

export const recentExportJobs: ExportJob[] = [
  { id: "ej-1", fileName: "audit-log-oct-2025", format: "CSV", initiatedBy: "Rahim Uddin", status: "Completed", time: "2 hours ago" },
  { id: "ej-2", fileName: "compliance-evidence", format: "PDF", initiatedBy: "Sarah Khan", status: "Completed", time: "5 hours ago" },
  { id: "ej-3", fileName: "training-activity-q3", format: "XLSX", initiatedBy: "Tanvir Ahmed", status: "Processing", time: "8 hours ago" },
  { id: "ej-4", fileName: "user-access-report", format: "PDF", initiatedBy: "Kevin Chen", status: "Completed", time: "1 day ago" },
  { id: "ej-5", fileName: "certificate-audit", format: "CSV", initiatedBy: "Nusrat Jahan", status: "Failed", time: "1 day ago" },
];

export interface FlaggedEvent {
  id: string;
  timestamp: string;
  user: string;
  event: string;
  severity: Severity;
}

export const flaggedEvents: FlaggedEvent[] = [
  { id: "fe-1", timestamp: "Oct 10, 2025 08:12 AM", user: "Unknown User", event: "Multiple failed logins", severity: "High" },
  { id: "fe-2", timestamp: "Oct 9, 2025 05:44 PM", user: "John Smith", event: "Unusual data export", severity: "High" },
  { id: "fe-3", timestamp: "Oct 8, 2025 11:28 AM", user: "Market Team", event: "Bulk user deletion", severity: "Medium" },
  { id: "fe-4", timestamp: "Oct 7, 2025 09:17 AM", user: "Lisa Brown", event: "Permission escalation", severity: "Medium" },
  { id: "fe-5", timestamp: "Oct 6, 2025 03:41 PM", user: "External IP", event: "Suspicious access location", severity: "High" },
];

export interface ScheduledReport {
  id: string;
  reportName: string;
  frequency: string;
  nextRun: string;
  format: string;
  recipientGroup: string;
  status: ScheduleStatus;
}

export const scheduledReports: ScheduledReport[] = [
  { id: "sr-1", reportName: "Monthly Audit Log", frequency: "Monthly", nextRun: "Nov 1, 2025", format: "CSV", recipientGroup: "HR-L&D Team", status: "Active" },
  { id: "sr-2", reportName: "Compliance Evidence", frequency: "Weekly", nextRun: "Oct 17, 2025", format: "PDF", recipientGroup: "Compliance Team", status: "Active" },
  { id: "sr-3", reportName: "User Activity Summary", frequency: "Monthly", nextRun: "Nov 1, 2025", format: "XLSX", recipientGroup: "Department Admins", status: "Active" },
  { id: "sr-4", reportName: "Certificate Issuance Report", frequency: "Weekly", nextRun: "Oct 17, 2025", format: "CSV", recipientGroup: "L&D Managers", status: "Active" },
  { id: "sr-5", reportName: "Access Control Changes", frequency: "Daily", nextRun: "Oct 11, 2025", format: "PDF", recipientGroup: "IT Security", status: "Active" },
  { id: "sr-6", reportName: "Training Completion Report", frequency: "Monthly", nextRun: "Nov 1, 2025", format: "XLSX", recipientGroup: "Executives", status: "Paused" },
];

export type RetentionStatus = "Active" | "Complete" | "Synced" | "Due Soon";

export const retentionStatusTone: Record<RetentionStatus, StatusTone> = {
  Active: "success",
  Complete: "success",
  Synced: "info",
  "Due Soon": "warning",
};

export interface RetentionItem {
  id: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  statusLabel: string;
  status: RetentionStatus;
}

export const retentionSnapshot: RetentionItem[] = [
  { id: "rs-1", icon: Database, title: "7-year retention policy", subtitle: "Audit logs retained for 7 years", statusLabel: "Active", status: "Active" },
  { id: "rs-2", icon: ShieldCheck, title: "Consent logs", subtitle: "User consent records up to date", statusLabel: "Complete", status: "Complete" },
  { id: "rs-3", icon: Cloud, title: "Certificate archive", subtitle: "All certificates backed up", statusLabel: "Synced", status: "Synced" },
  { id: "rs-4", icon: Clock, title: "Policy review due", subtitle: "Next review: Oct 24, 2025", statusLabel: "In 14 days", status: "Due Soon" },
];

export const auditQuickActions: QuickAction[] = [
  { id: "aqa-1", title: "Create Export", subtitle: "Generate a custom report in CSV, PDF, or XLSX", icon: FilePlus2, tone: "success" },
  { id: "aqa-2", title: "Download Audit Pack", subtitle: "Get complete audit data for compliance review", icon: Download, tone: "info" },
  { id: "aqa-3", title: "Share Compliance Report", subtitle: "Share with internal or external stakeholders", icon: Share2, tone: "neutral" },
  { id: "aqa-4", title: "Review Flagged Events", subtitle: "Investigate and resolve suspicious activities", icon: AlertTriangle, tone: "warning" },
];
