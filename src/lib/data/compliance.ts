import { UserCog, Send, Download, FileWarning, CheckCircle2, FileEdit, Users2, ShieldCheck, Info } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { RankedProgressItem } from "@/components/cards/RankedProgressCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export interface ComplianceTraining {
  id: string;
  name: string;
  audience: string;
  assigned: number;
  completion: number;
  dueDate: string;
  status: string;
  statusTone: StatusTone;
}

export const complianceStats: StatCardData[] = [
  { id: "required-trainings", label: "Required Trainings", value: "36", icon: "BookOpen", iconTone: "info", helperText: "Mandatory courses" },
  { id: "completion-rate", label: "Completion Rate", value: "89%", icon: "PieChart", iconTone: "success", trend: { direction: "up", label: "+6% vs last month" } },
  { id: "overdue-employees", label: "Overdue Employees", value: "74", icon: "Users", iconTone: "danger", trend: { direction: "up", label: "+12% vs last month" } },
  { id: "at-risk-departments", label: "At-Risk Departments", value: "3", icon: "AlertTriangle", iconTone: "danger", helperText: "Require immediate attention" },
  { id: "certificates-expiring-soon", label: "Certificates Expiring Soon", value: "28", icon: "FileBadge2", iconTone: "info", helperText: "Within next 60 days" },
  { id: "policy-acknowledgment-rate", label: "Policy Acknowledgment Rate", value: "94%", icon: "ShieldCheck", iconTone: "success", trend: { direction: "up", label: "+4% vs last month" } },
];

export const mandatoryTrainings: ComplianceTraining[] = [
  { id: "1", name: "Workplace Safety", audience: "All Employees", assigned: 860, completion: 92, dueDate: "Jan 31, 2025", status: "On Track", statusTone: "success" },
  { id: "2", name: "Data Privacy & Protection", audience: "All Employees", assigned: 860, completion: 88, dueDate: "Feb 15, 2025", status: "On Track", statusTone: "success" },
  { id: "3", name: "Cybersecurity Awareness", audience: "All Employees", assigned: 860, completion: 76, dueDate: "Jan 31, 2025", status: "Overdue", statusTone: "danger" },
  { id: "4", name: "Anti-Harassment", audience: "All Employees", assigned: 860, completion: 95, dueDate: "Mar 15, 2025", status: "On Track", statusTone: "success" },
  { id: "5", name: "Diversity & Inclusion", audience: "All Employees", assigned: 860, completion: 87, dueDate: "Mar 31, 2025", status: "At Risk", statusTone: "warning" },
  { id: "6", name: "Code of Conduct", audience: "All Employees", assigned: 860, completion: 98, dueDate: "Apr 15, 2025", status: "On Track", statusTone: "success" },
  { id: "7", name: "Emergency Response", audience: "Site & Facilities", assigned: 240, completion: 82, dueDate: "Feb 28, 2025", status: "At Risk", statusTone: "warning" },
  { id: "8", name: "Information Security Basics", audience: "IT, Engineering", assigned: 120, completion: 90, dueDate: "Mar 31, 2025", status: "On Track", statusTone: "success" },
];

export const complianceStatusDistribution: LegendDatum[] = [
  { id: "completed", label: "Completed", value: 768, percent: 89, color: "#22c55e" },
  { id: "in-progress", label: "In Progress", value: 52, percent: 6, color: "#3b82f6" },
  { id: "overdue", label: "Overdue", value: 74, percent: 9, color: "#ef4444" },
  { id: "not-started", label: "Not Started", value: 26, percent: 3, color: "#94a3b8" },
];

export const recentComplianceUpdates: FeedItem[] = [
  { id: "cu-1", title: "Workplace Safety completed by 24 employees", meta: "2 hours ago", icon: CheckCircle2, iconTone: "success" },
  { id: "cu-2", title: "Data Privacy & Protection updated", meta: "Jan 28, 2025 10:24 AM", icon: FileEdit, iconTone: "info" },
  { id: "cu-3", title: "New learners assigned to Cybersecurity", meta: "Jan 27, 2025 03:15 PM", icon: Users2, iconTone: "info" },
  { id: "cu-4", title: "Policy acknowledgement rate increased to 94%", meta: "Jan 26, 2025 11:08 AM", icon: ShieldCheck, iconTone: "success" },
  { id: "cu-5", title: "Emergency Response training deadline extended", meta: "Jan 25, 2025 04:32 PM", icon: Info, iconTone: "neutral" },
];

export const atRiskDepartments: RankedProgressItem[] = [
  { rank: 1, label: "Operations", percent: 62, tone: "danger" },
  { rank: 2, label: "Manufacturing", percent: 68, tone: "danger" },
  { rank: 3, label: "Sales & Business Dev", percent: 72, tone: "warning" },
  { rank: 4, label: "IT & Engineering", percent: 78, tone: "warning" },
  { rank: 5, label: "Finance & Accounting", percent: 85, tone: "info" },
];

export interface UpcomingTrainingDeadline {
  month: string;
  day: string;
  training: string;
  audience: string;
  learners: number;
}

export const upcomingTrainingDeadlines: UpcomingTrainingDeadline[] = [
  { month: "JAN", day: "31", training: "Cybersecurity Awareness", audience: "All Employees", learners: 74 },
  { month: "FEB", day: "15", training: "Data Privacy & Protection", audience: "All Employees", learners: 52 },
  { month: "FEB", day: "28", training: "Emergency Response", audience: "Site & Facilities", learners: 28 },
  { month: "MAR", day: "15", training: "Anti-Harassment", audience: "All Employees", learners: 18 },
  { month: "MAR", day: "31", training: "Diversity & Inclusion", audience: "All Employees", learners: 46 },
];

export interface PendingAcknowledgement {
  id: string;
  title: string;
  employeeCount: number;
}

export const pendingAcknowledgements: PendingAcknowledgement[] = [
  { id: "1", title: "Code of Conduct Policy", employeeCount: 48 },
  { id: "2", title: "Data Privacy Policy", employeeCount: 22 },
  { id: "3", title: "Acceptable Use Policy", employeeCount: 18 },
  { id: "4", title: "Anti-Harassment Policy", employeeCount: 12 },
];

export const complianceQuickActions: QuickAction[] = [
  { id: "cqa-1", title: "Assign Mandatory Training", subtitle: "Assign to employees or departments", icon: UserCog, tone: "info" },
  { id: "cqa-2", title: "Send Reminder", subtitle: "Notify overdue learners", icon: Send, tone: "success" },
  { id: "cqa-3", title: "Download Compliance Report", subtitle: "Get full compliance summary", icon: Download, tone: "warning" },
  { id: "cqa-4", title: "View Expiring Certificates", subtitle: "Check certificates expiring soon", icon: FileWarning, tone: "neutral" },
];
