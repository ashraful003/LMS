import { FilePlus2, ShieldCheck, RotateCcw, Award, XCircle, Download } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { RankedProgressItem } from "@/components/cards/RankedProgressCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";
import type { LineSeries } from "@/components/charts/MultiLineChart";

export type VerificationStatus = "Verified" | "Pending" | "Invalid";
export type CertificateStatus = "Active" | "Pending" | "Expiring Soon" | "Expired";

export interface Certificate {
  id: string;
  employee: string;
  course: string;
  certificateId: string;
  issueDate: string;
  expiryDate: string;
  verificationStatus: VerificationStatus;
  certificateStatus: CertificateStatus;
}

export const certificateStatusToneMap: Record<CertificateStatus, StatusTone> = {
  Active: "success",
  Pending: "warning",
  "Expiring Soon": "warning",
  Expired: "danger",
};

export const certificateStats: StatCardData[] = [
  { id: "total-issued", label: "Total Certificates Issued", value: "1,240", icon: "FileBadge2", iconTone: "info", trend: { direction: "up", label: "+18% from last month" } },
  { id: "active-templates", label: "Active Templates", value: "18", icon: "ClipboardList", iconTone: "success", trend: { direction: "up", label: "+12% " }, helperText: "currently active" },
  { id: "verified-certificates", label: "Verified Certificates", value: "1,180", icon: "ShieldCheck", iconTone: "info", trend: { direction: "up", label: "+14% " }, helperText: "successfully verified" },
  { id: "expiring-soon", label: "Expiring Soon", value: "32", icon: "Clock", iconTone: "warning", trend: { direction: "up", label: "+6% " }, helperText: "within 60 days" },
  { id: "pending-issuance", label: "Pending Issuance", value: "14", icon: "Users", iconTone: "neutral", trend: { direction: "down", label: "-22% " }, helperText: "awaiting issuance" },
  { id: "revoked-expired", label: "Revoked / Expired", value: "8", icon: "XCircle", iconTone: "danger", trend: { direction: "up", label: "+33% " }, helperText: "revoked or expired" },
];

export const certificates: Certificate[] = [
  { id: "1", employee: "Sarah Khan", course: "Leadership Essentials", certificateId: "CERT-2025-001", issueDate: "Jan 15, 2025", expiryDate: "Jan 15, 2027", verificationStatus: "Verified", certificateStatus: "Active" },
  { id: "2", employee: "Arif Hossain", course: "Data Privacy & Protection", certificateId: "CERT-2025-002", issueDate: "Jan 12, 2025", expiryDate: "Jan 12, 2026", verificationStatus: "Verified", certificateStatus: "Active" },
  { id: "3", employee: "Nusrat Jahan", course: "Agile Project Management", certificateId: "CERT-2025-003", issueDate: "Jan 10, 2025", expiryDate: "Jan 10, 2027", verificationStatus: "Verified", certificateStatus: "Active" },
  { id: "4", employee: "Tanvir Ahmed", course: "Cybersecurity Awareness", certificateId: "CERT-2025-004", issueDate: "Jan 08, 2025", expiryDate: "Jan 08, 2026", verificationStatus: "Verified", certificateStatus: "Active" },
  { id: "5", employee: "Rohan Das", course: "Workplace Safety", certificateId: "CERT-2025-005", issueDate: "Jan 05, 2025", expiryDate: "Jan 05, 2026", verificationStatus: "Pending", certificateStatus: "Pending" },
  { id: "6", employee: "Meher Afroz", course: "Diversity & Inclusion", certificateId: "CERT-2024-318", issueDate: "Dec 20, 2024", expiryDate: "Dec 20, 2025", verificationStatus: "Verified", certificateStatus: "Active" },
  { id: "7", employee: "Kazi Fahim", course: "Customer Service Mastery", certificateId: "CERT-2024-290", issueDate: "Dec 15, 2024", expiryDate: "Dec 15, 2025", verificationStatus: "Verified", certificateStatus: "Expiring Soon" },
  { id: "8", employee: "Taslima Akter", course: "Product Management", certificateId: "CERT-2024-275", issueDate: "Nov 28, 2024", expiryDate: "Nov 28, 2025", verificationStatus: "Verified", certificateStatus: "Active" },
  { id: "9", employee: "Imran Hossain", course: "Change Management", certificateId: "CERT-2024-260", issueDate: "Nov 10, 2024", expiryDate: "Nov 10, 2025", verificationStatus: "Invalid", certificateStatus: "Expired" },
  { id: "10", employee: "Sadia Nur", course: "Digital Marketing Fundamentals", certificateId: "CERT-2024-245", issueDate: "Oct 25, 2024", expiryDate: "Oct 25, 2025", verificationStatus: "Verified", certificateStatus: "Active" },
];

export const certificateStatusDistribution: LegendDatum[] = [
  { id: "verified", label: "Verified", value: 1180, percent: 95, color: "#22c55e" },
  { id: "pending", label: "Pending", value: 14, percent: 1, color: "#f59e0b" },
  { id: "expiring-soon", label: "Expiring Soon", value: 32, percent: 3, color: "#f97316" },
  { id: "revoked", label: "Revoked", value: 5, percent: 0, color: "#ef4444" },
  { id: "expired", label: "Expired", value: 8, percent: 1, color: "#8b5cf6" },
];

export const recentCertificateUpdates: FeedItem[] = [
  { id: "cu-1", avatarName: "Sarah Khan", title: "Sarah Khan", subtitle: "Certificate issued for Leadership Essentials", meta: "2 hours ago", icon: FilePlus2, iconTone: "success" },
  { id: "cu-2", avatarName: "Tanvir Ahmed", title: "Tanvir Ahmed", subtitle: "Certificate verified for Cybersecurity Awareness", meta: "5 hours ago", icon: ShieldCheck, iconTone: "info" },
  { id: "cu-3", avatarName: "Meher Afroz", title: "Meher Afroz", subtitle: "Certificate renewed for Diversity & Inclusion", meta: "1 day ago", icon: RotateCcw, iconTone: "info" },
  { id: "cu-4", avatarName: "Rohan Das", title: "Rohan Das", subtitle: "Certificate issued for Workplace Safety", meta: "2 days ago", icon: Award, iconTone: "success" },
  { id: "cu-5", avatarName: "Imran Hossain", title: "Imran Hossain", subtitle: "Certificate revoked for Change Management", meta: "3 days ago", icon: XCircle, iconTone: "danger" },
];

export interface UpcomingExpiration {
  month: string;
  day: string;
  employee: string;
  course: string;
  daysLeft: number;
}

export const upcomingExpirations: UpcomingExpiration[] = [
  { month: "FEB", day: "15", employee: "Kazi Fahim", course: "Customer Service Mastery", daysLeft: 26 },
  { month: "MAR", day: "02", employee: "Nusrat Jahan", course: "Agile Project Management", daysLeft: 41 },
  { month: "MAR", day: "10", employee: "Meher Afroz", course: "Diversity & Inclusion", daysLeft: 49 },
  { month: "MAR", day: "18", employee: "Taslima Akter", course: "Product Management", daysLeft: 57 },
  { month: "MAR", day: "25", employee: "Arif Hossain", course: "Data Privacy & Protection", daysLeft: 64 },
];

export const certificateIssuanceTrendLabels = ["Aug 24", "Sep 24", "Oct 24", "Nov 24", "Dec 24", "Jan 25"];

export const certificateIssuanceTrendSeries: LineSeries[] = [
  { id: "issued", label: "Certificates Issued", color: "#3b82f6", values: [90, 105, 120, 135, 155, 180] },
  { id: "target", label: "Target", color: "#94a3b8", dashed: true, values: [95, 100, 110, 130, 140, 160] },
];

export const topCertifiedDepartments: RankedProgressItem[] = [
  { rank: 1, label: "Technology", sublabel: "320", percent: 92 },
  { rank: 2, label: "Operations", sublabel: "250", percent: 85 },
  { rank: 3, label: "Sales & Marketing", sublabel: "210", percent: 78 },
  { rank: 4, label: "Human Resources", sublabel: "180", percent: 72 },
  { rank: 5, label: "Finance", sublabel: "160", percent: 68 },
];

export const certificateQuickActions: QuickAction[] = [
  { id: "ceqa-1", title: "Create Template", subtitle: "Design a new certificate", icon: FilePlus2, tone: "info" },
  { id: "ceqa-2", title: "Issue Certificate", subtitle: "Generate & send to employee", icon: Award, tone: "success" },
  { id: "ceqa-3", title: "Verify Certificate", subtitle: "Check authenticity", icon: ShieldCheck, tone: "warning" },
  { id: "ceqa-4", title: "Download Certificate Report", subtitle: "Export records & analytics", icon: Download, tone: "neutral" },
];
