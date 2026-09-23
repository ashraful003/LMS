import {
  BookOpen,
  Award,
  Plane,
  Laptop,
  Users2,
  Megaphone,
  PlusCircle,
  CheckCircle2,
  Receipt,
  FileBarChart,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";
import type { Insight } from "@/components/cards/TopInsightsCard";

export interface BudgetBarSeries {
  id: string;
  label: string;
  color: string;
  values: number[];
}

export type BudgetCategory = "Course Fees" | "Certifications" | "Travel & Lodging" | "Tools & Software" | "Trainer Fees" | "Events & Workshops";
export type BudgetRequestStatus = "Approved" | "Pending" | "Under Review" | "Rejected";

export const budgetCategoryIcon: Record<BudgetCategory, LucideIcon> = {
  "Course Fees": BookOpen,
  Certifications: Award,
  "Travel & Lodging": Plane,
  "Tools & Software": Laptop,
  "Trainer Fees": Users2,
  "Events & Workshops": Megaphone,
};

export const budgetRequestStatusTone: Record<BudgetRequestStatus, StatusTone> = {
  Approved: "success",
  Pending: "warning",
  "Under Review": "info",
  Rejected: "danger",
};

export interface BudgetRequest {
  id: string;
  title: string;
  department: string;
  requestedBy: string;
  category: BudgetCategory;
  amount: string;
  submittedDate: string;
  status: BudgetRequestStatus;
}

export const budgetStats: StatCardData[] = [
  { id: "total-budget", label: "Total Training Budget", value: "$250,000", icon: "Wallet", iconTone: "info", trend: { direction: "up", label: "+10% vs last year" } },
  { id: "spent-to-date", label: "Spent to Date", value: "$164,500", icon: "CreditCard", iconTone: "danger", trend: { direction: "up", label: "+18% vs last quarter" } },
  { id: "remaining-budget", label: "Remaining Budget", value: "$85,500", icon: "PiggyBank", iconTone: "success", trend: { direction: "down", label: "-12% vs last quarter" } },
  { id: "pending-requests", label: "Pending Requests", value: "14", icon: "Clock", iconTone: "warning", trend: { direction: "up", label: "+4 this week" } },
  { id: "avg-cost-employee", label: "Avg. Cost / Employee", value: "$429", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+6% vs last quarter" } },
  { id: "cost-savings", label: "Cost Savings (YTD)", value: "$18,200", icon: "TrendingDown", iconTone: "success", trend: { direction: "up", label: "+22% vs last year" } },
];

export const budgetSpentPercent = 66;
export const budgetRemainingPercent = 34;

export const departmentSpend: { label: string; value: number; color?: string }[] = [
  { label: "Technology", value: 42800, color: "#3b82f6" },
  { label: "Operations", value: 34200, color: "#22c55e" },
  { label: "Sales & Marketing", value: 28600, color: "#f59e0b" },
  { label: "Human Resources", value: 21400, color: "#8b5cf6" },
  { label: "Finance", value: 19800, color: "#0ea5e9" },
  { label: "Customer Support", value: 17700, color: "#ef4444" },
];

export const monthlySpendLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const monthlySpendBars: BudgetBarSeries[] = [
  { id: "budgeted", label: "Budgeted Spend", color: "#c7d2fe", values: [18000, 18500, 19000, 19500, 20000, 20500, 21000, 21000, 21500, 22000, 22500, 23000] },
  { id: "actual", label: "Actual Spend", color: "#3b82f6", values: [15200, 16800, 17400, 18900, 19200, 20100, 22400, 21600, 20800, 12100, 0, 0] },
];

export const budgetDistribution: LegendDatum[] = [
  { id: "course-fees", label: "Course Fees", value: 54285, percent: 33, color: "#3b82f6" },
  { id: "trainer-fees", label: "Trainer Fees", value: 32900, percent: 20, color: "#22c55e" },
  { id: "travel-lodging", label: "Travel & Lodging", value: 26320, percent: 16, color: "#f59e0b" },
  { id: "certifications", label: "Certifications", value: 21385, percent: 13, color: "#8b5cf6" },
  { id: "tools-software", label: "Tools & Software", value: 16450, percent: 10, color: "#0ea5e9" },
  { id: "events-workshops", label: "Events & Workshops", value: 13160, percent: 8, color: "#ef4444" },
];

export const recentExpenseActivity: FeedItem[] = [
  { id: "ea-1", avatarName: "Sarah Ahmed", title: "Sarah Ahmed submitted an expense", subtitle: "PMP Certification Exam", value: "$425", meta: "2 hours ago" },
  { id: "ea-2", avatarName: "David Wilson", title: "David Wilson's request was approved", subtitle: "AWS re/Invent Travel & Lodging", value: "$2,150", meta: "5 hours ago" },
  { id: "ea-3", avatarName: "Priya Sharma", title: "Priya Sharma submitted an expense", subtitle: "Cloud Architecture Course Fee", value: "$680", meta: "1 day ago" },
  { id: "ea-4", avatarName: "Michael Chen", title: "Michael Chen's request was rejected", subtitle: "Duplicate software license", value: "$99", meta: "1 day ago" },
  { id: "ea-5", avatarName: "Ayesha Khan", title: "Ayesha Khan submitted an expense", subtitle: "Digital Marketing Workshop", value: "$310", meta: "2 days ago" },
];

export const budgetRequests: BudgetRequest[] = [
  { id: "1", title: "AWS Certified Solutions Architect", department: "IT", requestedBy: "Priya Sharma", category: "Certifications", amount: "$425", submittedDate: "Jan 22, 2025", status: "Pending" },
  { id: "2", title: "AWS re/Invent 2025 Conference", department: "IT", requestedBy: "David Wilson", category: "Travel & Lodging", amount: "$2,150", submittedDate: "Jan 20, 2025", status: "Approved" },
  { id: "3", title: "Strategic Leadership Program", department: "Operations", requestedBy: "Sarah Ahmed", category: "Course Fees", amount: "$680", submittedDate: "Jan 18, 2025", status: "Under Review" },
  { id: "4", title: "Figma Enterprise License Renewal", department: "Product", requestedBy: "Michael Chen", category: "Tools & Software", amount: "$1,200", submittedDate: "Jan 16, 2025", status: "Rejected" },
  { id: "5", title: "External Trainer — Negotiation Skills", department: "Sales", requestedBy: "Ayesha Khan", category: "Trainer Fees", amount: "$3,400", submittedDate: "Jan 15, 2025", status: "Approved" },
  { id: "6", title: "Annual HR Leadership Summit", department: "Human Resources", requestedBy: "Maria Garcia", category: "Events & Workshops", amount: "$950", submittedDate: "Jan 12, 2025", status: "Pending" },
];

export interface UpcomingPayment {
  id: string;
  name: string;
  category: string;
  amount: string;
  dueInDays: number;
}

export const upcomingPayments: UpcomingPayment[] = [
  { id: "up-1", name: "LinkedIn Learning", category: "Tools & Software", amount: "$4,200", dueInDays: 5 },
  { id: "up-2", name: "Coursera for Business", category: "Tools & Software", amount: "$6,800", dueInDays: 9 },
  { id: "up-3", name: "AWS Training Credits", category: "Tools & Software", amount: "$2,500", dueInDays: 14 },
  { id: "up-4", name: "Zoom Enterprise", category: "Tools & Software", amount: "$1,150", dueInDays: 21 },
];

export const topBudgetInsights: Insight[] = [
  { id: "bi-1", icon: TrendingDown, tone: "success", headline: "12% Lower Cost per Certification", description: "Bulk certification vouchers reduced average cost this quarter." },
  { id: "bi-2", icon: Receipt, tone: "warning", headline: "$8,200 in Unused Licenses", description: "Tools & Software spend includes 6 idle seats across 3 platforms." },
  { id: "bi-3", icon: Plane, tone: "info", headline: "Travel Costs Up 22%", description: "Conference attendance drove higher spend in Q1 vs. last quarter." },
  { id: "bi-4", icon: FileBarChart, tone: "neutral", headline: "On Track to Close Under Budget", description: "Current burn rate projects a 6% surplus by year end." },
];

export const budgetQuickActions: QuickAction[] = [
  { id: "bqa-1", title: "Create Budget", subtitle: "Set up a new department budget", icon: PlusCircle, tone: "info" },
  { id: "bqa-2", title: "Approve Request", subtitle: "Review pending budget requests", icon: CheckCircle2, tone: "success" },
  { id: "bqa-3", title: "Add Expense", subtitle: "Log a new training expense", icon: Receipt, tone: "warning" },
  { id: "bqa-4", title: "Download Report", subtitle: "Export budget & spend summary", icon: FileBarChart, tone: "neutral" },
];
