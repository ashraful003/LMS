import { CheckCircle2, XCircle, FileText, AlertTriangle } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { PlanTier } from "@/components/common/PlanBadge";

export const platformBillingStats: StatCardData[] = [
  { id: "mrr", label: "Monthly Recurring Revenue", value: "$124,500", icon: "Database", iconTone: "info", trend: { direction: "up", label: "+12%" }, helperText: "vs last month" },
  { id: "arr", label: "Annual Recurring Revenue", value: "$1.49M", icon: "BarChart3", iconTone: "info", trend: { direction: "up", label: "+18%" }, helperText: "vs last year" },
  { id: "paid-orgs", label: "Paid Organizations", value: "22", icon: "Users2", iconTone: "info", trend: { direction: "up", label: "+10%" }, helperText: "vs last month" },
  { id: "pending-invoices", label: "Pending Invoices", value: "9", icon: "FileText", iconTone: "info", trend: { direction: "down", label: "-25%" }, helperText: "vs last month" },
  { id: "failed-payments", label: "Failed Payments", value: "3", icon: "AlertTriangle", iconTone: "danger", trend: { direction: "down", label: "-40%" }, helperText: "vs last month" },
  { id: "avg-revenue-per-org", label: "Average Revenue per Org", value: "$5,660", icon: "Database", iconTone: "info", trend: { direction: "up", label: "+8%" }, helperText: "vs last month" },
];

export const monthlyRevenueLabels = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
export const monthlyRevenueValues = [86000, 91000, 89000, 98000, 104000, 112000, 124500];

export const revenueByPlan: LegendDatum[] = [
  { id: "enterprise", label: "Enterprise", value: 284240, percent: 38, color: "#3b82f6" },
  { id: "professional", label: "Professional", value: 209440, percent: 28, color: "#22c55e" },
  { id: "team", label: "Team", value: 134640, percent: 18, color: "#f59e0b" },
  { id: "starter", label: "Starter", value: 74800, percent: 10, color: "#8b5cf6" },
  { id: "custom", label: "Custom", value: 44880, percent: 6, color: "#ef4444" },
];

export const collectionsSummary = { collected: 642000, collectedPercent: 86, outstanding: 106000, outstandingPercent: 14 };

export interface CollectionsMonthRow {
  label: string;
  collected: number;
  outstanding: number;
}

export const collectionsByMonth: CollectionsMonthRow[] = [
  { label: "May", collected: 74000, outstanding: 14000 },
  { label: "Jun", collected: 79000, outstanding: 12000 },
  { label: "Jul", collected: 76000, outstanding: 16000 },
  { label: "Aug", collected: 84000, outstanding: 15000 },
  { label: "Sep", collected: 88000, outstanding: 17000 },
  { label: "Oct", collected: 95000, outstanding: 18000 },
  { label: "Nov", collected: 98000, outstanding: 15000 },
];

export type BillingCycle = "Monthly" | "Yearly";
export type PaymentStatus = "Paid" | "Pending" | "Failed";
export type RenewalStatus = "Auto-renew" | "At risk" | "Cancelled";

export const paymentStatusTone: Record<PaymentStatus, StatusTone> = {
  Paid: "success",
  Pending: "warning",
  Failed: "danger",
};

export const renewalStatusTone: Record<RenewalStatus, StatusTone> = {
  "Auto-renew": "success",
  "At risk": "danger",
  Cancelled: "neutral",
};

export interface OrgBillingRow {
  id: string;
  code: string;
  name: string;
  plan: PlanTier;
  billingCycle: BillingCycle;
  amount: number;
  paymentStatus: PaymentStatus;
  nextInvoiceDate: string;
  renewalStatus: RenewalStatus;
}

export const TOTAL_BILLED_ORGS = 24;

export const orgBillingRows: OrgBillingRow[] = [
  { id: "ob-1", code: "AC", name: "Acme Corp", plan: "Enterprise", billingCycle: "Monthly", amount: 12500, paymentStatus: "Paid", nextInvoiceDate: "Dec 1, 2024", renewalStatus: "Auto-renew" },
  { id: "ob-2", code: "GT", name: "GlobalTech", plan: "Professional", billingCycle: "Yearly", amount: 25000, paymentStatus: "Paid", nextInvoiceDate: "Jan 15, 2025", renewalStatus: "Auto-renew" },
  { id: "ob-3", code: "IN", name: "InnovateSoft", plan: "Team", billingCycle: "Monthly", amount: 4800, paymentStatus: "Pending", nextInvoiceDate: "Nov 20, 2024", renewalStatus: "Auto-renew" },
  { id: "ob-4", code: "BL", name: "BrightLearn", plan: "Professional", billingCycle: "Monthly", amount: 8900, paymentStatus: "Paid", nextInvoiceDate: "Dec 5, 2024", renewalStatus: "Auto-renew" },
  { id: "ob-5", code: "NS", name: "NextStep Ltd.", plan: "Enterprise", billingCycle: "Yearly", amount: 38000, paymentStatus: "Failed", nextInvoiceDate: "Nov 18, 2024", renewalStatus: "At risk" },
  { id: "ob-6", code: "CH", name: "CareWell Health", plan: "Team", billingCycle: "Monthly", amount: 6200, paymentStatus: "Paid", nextInvoiceDate: "Dec 2, 2024", renewalStatus: "Auto-renew" },
];

export interface RecentTransactionRow {
  id: string;
  date: string;
  transactionId: string;
  organization: string;
  description: string;
  amount: number;
  status: PaymentStatus;
  paymentMethod: string;
}

export const recentTransactions: RecentTransactionRow[] = [
  { id: "txn-1", date: "Nov 16, 2024 10:24 AM", transactionId: "TXN-2024-8832", organization: "Acme Corp", description: "Invoice payment", amount: 12500, status: "Paid", paymentMethod: "Visa •••• 4242" },
  { id: "txn-2", date: "Nov 15, 2024 03:18 PM", transactionId: "TXN-2024-8831", organization: "GlobalTech", description: "Annual subscription", amount: 25000, status: "Paid", paymentMethod: "Bank Transfer" },
  { id: "txn-3", date: "Nov 15, 2024 11:02 AM", transactionId: "TXN-2024-8830", organization: "InnovateSoft", description: "Invoice payment", amount: 4800, status: "Pending", paymentMethod: "—" },
  { id: "txn-4", date: "Nov 14, 2024 09:41 AM", transactionId: "TXN-2024-8829", organization: "BrightLearn", description: "Subscription renewal", amount: 8900, status: "Paid", paymentMethod: "Mastercard •••• 3187" },
  { id: "txn-5", date: "Nov 13, 2024 04:27 PM", transactionId: "TXN-2024-8828", organization: "NextStep Ltd.", description: "Payment attempt", amount: 38000, status: "Failed", paymentMethod: "Visa •••• 9012" },
];

export const recentInvoicePaymentActivity: FeedItem[] = [
  { id: "ri-1", title: "Invoice #INV-2024-1187", subtitle: "Acme Corp", meta: "2 hours ago", value: "$12,500", icon: FileText, iconTone: "success" },
  { id: "ri-2", title: "Payment received", subtitle: "GlobalTech", meta: "4 hours ago", value: "$25,600", icon: CheckCircle2, iconTone: "success" },
  { id: "ri-3", title: "Invoice #INV-2024-1185", subtitle: "InnovateSoft", meta: "6 hours ago", value: "$4,800", icon: FileText, iconTone: "neutral" },
  { id: "ri-4", title: "Payment failed", subtitle: "NextStep Ltd.", meta: "9 hours ago", value: "$38,000", icon: XCircle, iconTone: "danger" },
  { id: "ri-5", title: "Invoice #INV-2024-1184", subtitle: "BrightLearn", meta: "1 day ago", value: "$8,900", icon: FileText, iconTone: "success" },
];

export const outstandingBalances: FeedItem[] = [
  { id: "out-1", title: "NextStep Ltd.", value: "$38,000", badge: { label: "Overdue (5 days)", tone: "danger" }, icon: AlertTriangle, iconTone: "danger" },
  { id: "out-2", title: "EduPartners", value: "$12,600", badge: { label: "Overdue (12 days)", tone: "danger" }, icon: AlertTriangle, iconTone: "danger" },
  { id: "out-3", title: "SkillForge", value: "$7,400", badge: { label: "Overdue (8 days)", tone: "danger" }, icon: AlertTriangle, iconTone: "danger" },
  { id: "out-4", title: "LearnHub", value: "$4,200", badge: { label: "Due in 3 days", tone: "warning" }, icon: AlertTriangle, iconTone: "warning" },
  { id: "out-5", title: "Alpha Institute", value: "$3,800", badge: { label: "Due in 6 days", tone: "warning" }, icon: AlertTriangle, iconTone: "warning" },
];

export const upcomingRenewals: FeedItem[] = [
  { id: "ur-1", title: "GlobalTech", subtitle: "Jan 15, 2025", badge: { label: "60 days", tone: "neutral" }, avatarName: "GlobalTech" },
  { id: "ur-2", title: "NextStep Ltd.", subtitle: "Jan 20, 2025", badge: { label: "65 days", tone: "neutral" }, avatarName: "NextStep Ltd." },
  { id: "ur-3", title: "Acme Corp", subtitle: "Feb 1, 2025", badge: { label: "77 days", tone: "neutral" }, avatarName: "Acme Corp" },
  { id: "ur-4", title: "BrightLearn", subtitle: "Feb 5, 2025", badge: { label: "81 days", tone: "neutral" }, avatarName: "BrightLearn" },
  { id: "ur-5", title: "CareWell Health", subtitle: "Feb 12, 2025", badge: { label: "88 days", tone: "neutral" }, avatarName: "CareWell Health" },
];
