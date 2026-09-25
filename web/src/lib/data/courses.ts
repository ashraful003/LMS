import {
  Plus,
  BookOpenCheck,
  ClipboardList,
  BarChart3,
  Users2,
  BookOpen,
  ShieldCheck,
  AlertTriangle,
  Archive,
} from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { RankedProgressItem } from "@/components/cards/RankedProgressCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export interface Course {
  id: string;
  name: string;
  category: string;
  format: string;
  enrolled: number;
  completionRate: number;
  status: string;
  statusTone: StatusTone;
  lastUpdated: string;
  /** Icon name looked up dynamically client-side (see CourseTable) — a component
   *  reference can't cross the server/client boundary as row data. */
  icon: string;
  iconTone: StatusTone;
}

export const courseStats: StatCardData[] = [
  { id: "total-courses", label: "Total Courses", value: "142", icon: "BookOpen", iconTone: "info", trend: { direction: "up", label: "+18% from last month" } },
  { id: "active-courses", label: "Active Courses", value: "118", icon: "Layers", iconTone: "success", trend: { direction: "up", label: "+12% from last month" } },
  { id: "total-enrollments", label: "Total Enrollments", value: "672", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+26% from last month" } },
  { id: "completion-rate", label: "Completion Rate", value: "76%", icon: "Target", iconTone: "success", trend: { direction: "up", label: "+9% from last month" } },
  { id: "blended-courses", label: "Blended Courses", value: "36", icon: "Monitor", iconTone: "info", trend: { direction: "up", label: "+20% from last month" } },
  { id: "overdue-courses", label: "Overdue Courses", value: "8", icon: "AlertTriangle", iconTone: "danger", trend: { direction: "up", label: "+2 from last month" } },
];

export const courses: Course[] = [
  { id: "1", name: "Workplace Safety", category: "Health & Safety", format: "Video", enrolled: 240, completionRate: 92, status: "Active", statusTone: "success", lastUpdated: "Jan 28, 2025", icon: "ShieldCheck", iconTone: "warning" },
  { id: "2", name: "Leadership Essentials", category: "Leadership", format: "Blended", enrolled: 185, completionRate: 78, status: "Active", statusTone: "success", lastUpdated: "Jan 20, 2025", icon: "Users2", iconTone: "info" },
  { id: "3", name: "Data Privacy & Protection", category: "Compliance", format: "Video", enrolled: 320, completionRate: 85, status: "Active", statusTone: "success", lastUpdated: "Jan 18, 2025", icon: "ShieldCheck", iconTone: "neutral" },
  { id: "4", name: "Cybersecurity Awareness", category: "IT & Security", format: "Video", enrolled: 410, completionRate: 68, status: "Active", statusTone: "success", lastUpdated: "Jan 15, 2025", icon: "ShieldCheck", iconTone: "warning" },
  { id: "5", name: "Diversity & Inclusion", category: "People & Culture", format: "Live", enrolled: 160, completionRate: 74, status: "Draft", statusTone: "neutral", lastUpdated: "Jan 10, 2025", icon: "Users2", iconTone: "danger" },
  { id: "6", name: "Customer Service Mastery", category: "Customer Success", format: "Blended", enrolled: 290, completionRate: 81, status: "Active", statusTone: "success", lastUpdated: "Jan 8, 2025", icon: "BookOpenCheck", iconTone: "info" },
  { id: "7", name: "Technical Skills Upgrade", category: "Technology", format: "Video", enrolled: 220, completionRate: 69, status: "Review Needed", statusTone: "warning", lastUpdated: "Jan 5, 2025", icon: "BookOpen", iconTone: "neutral" },
  { id: "8", name: "Compliance & Ethics", category: "Compliance", format: "Reading", enrolled: 180, completionRate: 88, status: "Archived", statusTone: "neutral", lastUpdated: "Dec 28, 2024", icon: "ClipboardList", iconTone: "info" },
];

export const courseFormatDistribution: LegendDatum[] = [
  { id: "video", label: "Video", value: 48, percent: 34, color: "#3b82f6" },
  { id: "blended", label: "Blended", value: 36, percent: 25, color: "#22c55e" },
  { id: "live", label: "Live", value: 24, percent: 17, color: "#8b5cf6" },
  { id: "reading", label: "Reading", value: 20, percent: 14, color: "#f59e0b" },
  { id: "quiz", label: "Quiz/Assessment", value: 14, percent: 10, color: "#eab308" },
];

export const courseCompletionTrend = [
  { label: "Aug 24", value: 58 },
  { label: "Sep 24", value: 63 },
  { label: "Oct 24", value: 65 },
  { label: "Nov 24", value: 68 },
  { label: "Dec 24", value: 70 },
  { label: "Jan 25", value: 76 },
];

export const topPerformingCourses: RankedProgressItem[] = [
  { rank: 1, label: "Workplace Safety", percent: 92 },
  { rank: 2, label: "Data Privacy & Protection", percent: 85 },
  { rank: 3, label: "Customer Service Mastery", percent: 81 },
  { rank: 4, label: "Leadership Essentials", percent: 78 },
  { rank: 5, label: "Diversity & Inclusion", percent: 74 },
];

export const recentCourseUpdates: FeedItem[] = [
  { id: "cu-1", title: "Leadership Essentials updated", subtitle: "Content and assessment revised", meta: "2h ago", icon: Users2, iconTone: "info" },
  { id: "cu-2", title: "New course published", subtitle: "AI for Business Productivity", meta: "5h ago", icon: BookOpen, iconTone: "success" },
  { id: "cu-3", title: "Cybersecurity Awareness updated", subtitle: "Added new simulation module", meta: "1d ago", icon: ShieldCheck, iconTone: "warning" },
  { id: "cu-4", title: "Course marked for review", subtitle: "Technical Skills Upgrade", meta: "2d ago", icon: AlertTriangle, iconTone: "warning" },
  { id: "cu-5", title: "Compliance & Ethics archived", subtitle: "Moved to archive", meta: "3d ago", icon: Archive, iconTone: "neutral" },
];

export const courseQuickActions: QuickAction[] = [
  { id: "cqa-1", title: "Add New Course", subtitle: "Create a new course", icon: Plus, tone: "info" },
  { id: "cqa-2", title: "Manage Enrollments", subtitle: "View and manage learners", icon: Users2, tone: "success" },
  { id: "cqa-3", title: "Course Categories", subtitle: "Organize course library", icon: ClipboardList, tone: "warning" },
  { id: "cqa-4", title: "Course Reports", subtitle: "View learning analytics", icon: BarChart3, tone: "neutral" },
];
