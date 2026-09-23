import { CalendarPlus, UserCog, ClipboardCheck, BarChart3, CheckCircle2, CalendarClock, Users2, Wrench } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";
import type { UpcomingTrainerSession } from "@/lib/data/trainers";
import type { LineSeries } from "@/components/charts/MultiLineChart";

export interface Session {
  id: string;
  title: string;
  course: string;
  trainer: string;
  date: string;
  time: string;
  format: "Virtual" | "In-person";
  enrolled: number;
  attendance: string;
  status: string;
  statusTone: StatusTone;
}

export const sessionStats: StatCardData[] = [
  { id: "total-sessions", label: "Total Sessions", value: "142", icon: "CalendarDays", iconTone: "info", trend: { direction: "up", label: "+18% from last month" } },
  { id: "upcoming-sessions", label: "Upcoming Sessions", value: "28", icon: "PlayCircle", iconTone: "success", trend: { direction: "up", label: "+12% " }, helperText: "Next 30 days" },
  { id: "completed-sessions", label: "Completed Sessions", value: "94", icon: "CheckCircle2", iconTone: "success", trend: { direction: "up", label: "+28% from last month" } },
  { id: "average-attendance", label: "Average Attendance Rate", value: "86%", icon: "Users", iconTone: "warning", trend: { direction: "up", label: "+6% " }, helperText: "across all sessions" },
  { id: "virtual-sessions", label: "Virtual Sessions", value: "52", icon: "Monitor", iconTone: "neutral", trend: { direction: "up", label: "+24% " }, helperText: "37% of total" },
  { id: "pending-approvals", label: "Pending Approvals", value: "6", icon: "Clock", iconTone: "danger", trend: { direction: "down", label: "-40% " }, helperText: "Require attention" },
];

export const sessions: Session[] = [
  { id: "1", title: "Workplace Safety Essentials", course: "Workplace Safety", trainer: "Dr. Arif Hossain", date: "Jan 20, 2025", time: "10:00 AM – 12:00 PM", format: "Virtual", enrolled: 28, attendance: "26 (93%)", status: "Completed", statusTone: "success" },
  { id: "2", title: "Effective Communication", course: "Leadership Essentials", trainer: "Sarah Khan", date: "Jan 22, 2025", time: "2:00 PM – 4:00 PM", format: "In-person", enrolled: 24, attendance: "22 (92%)", status: "Upcoming", statusTone: "info" },
  { id: "3", title: "Agile Project Management", course: "Product Management", trainer: "Nusrat Jahan", date: "Jan 25, 2025", time: "11:00 AM – 1:00 PM", format: "Virtual", enrolled: 32, attendance: "–", status: "Upcoming", statusTone: "info" },
  { id: "4", title: "Diversity & Inclusion", course: "Diversity & Inclusion", trainer: "Robert Chen", date: "Jan 28, 2025", time: "2:00 PM – 4:00 PM", format: "In-person", enrolled: 20, attendance: "–", status: "Scheduled", statusTone: "neutral" },
  { id: "5", title: "Data Privacy & Protection", course: "Compliance & Ethics", trainer: "Tariq Ahmed", date: "Jan 30, 2025", time: "10:00 AM – 12:00 PM", format: "Virtual", enrolled: 26, attendance: "24 (92%)", status: "Completed", statusTone: "success" },
  { id: "6", title: "Customer Service Mastery", course: "Customer Success", trainer: "Nusrat Jahan", date: "Feb 03, 2025", time: "2:00 PM – 4:00 PM", format: "In-person", enrolled: 18, attendance: "–", status: "Scheduled", statusTone: "neutral" },
  { id: "7", title: "AI for Business Productivity", course: "Technical Skills", trainer: "Dr. Arif Hossain", date: "Feb 05, 2025", time: "10:00 AM – 12:00 PM", format: "Virtual", enrolled: 40, attendance: "–", status: "Upcoming", statusTone: "info" },
  { id: "8", title: "Change Management Workshop", course: "Change Management", trainer: "Sarah Khan", date: "Feb 07, 2025", time: "2:00 PM – 4:00 PM", format: "In-person", enrolled: 22, attendance: "–", status: "Pending", statusTone: "warning" },
];

export const sessionFormatDistribution: LegendDatum[] = [
  { id: "virtual", label: "Virtual", value: 52, percent: 37, color: "#3b82f6" },
  { id: "in-person", label: "In-person", value: 64, percent: 45, color: "#f59e0b" },
  { id: "hybrid", label: "Hybrid", value: 18, percent: 13, color: "#8b5cf6" },
  { id: "other", label: "Other", value: 8, percent: 6, color: "#22c55e" },
];

export const recentSessionUpdates: FeedItem[] = [
  { id: "su-1", avatarName: "Dr. Arif Hossain", title: "Dr. Arif Hossain", subtitle: "Marked session as completed: Workplace Safety Essentials", meta: "2 hours ago", icon: CheckCircle2, iconTone: "success" },
  { id: "su-2", avatarName: "Sarah Khan", title: "Sarah Khan", subtitle: "Updated session schedule: Effective Communication", meta: "5 hours ago", icon: CalendarClock, iconTone: "info" },
  { id: "su-3", avatarName: "Nusrat Jahan", title: "Nusrat Jahan", subtitle: "New session created: Customer Service Mastery", meta: "1 day ago", icon: CalendarPlus, iconTone: "info" },
  { id: "su-4", avatarName: "Tariq Ahmed", title: "Tariq Ahmed", subtitle: "Added 5 new participants: Data Privacy & Protection", meta: "2 days ago", icon: Users2, iconTone: "neutral" },
  { id: "su-5", avatarName: "Robert Chen", title: "Robert Chen", subtitle: "Session materials updated: Diversity & Inclusion", meta: "3 days ago", icon: Wrench, iconTone: "warning" },
];

export const upcomingSessionsList: UpcomingTrainerSession[] = [
  { month: "JAN", day: "22", title: "Effective Communication", trainer: "Sarah Khan", time: "2:00 PM – 4:00 PM", format: "In-person" },
  { month: "JAN", day: "25", title: "Agile Project Management", trainer: "Nusrat Jahan", time: "11:00 AM – 1:00 PM", format: "Virtual" },
  { month: "JAN", day: "28", title: "Diversity & Inclusion", trainer: "Robert Chen", time: "2:00 PM – 4:00 PM", format: "In-person" },
  { month: "JAN", day: "30", title: "Data Privacy & Protection", trainer: "Tariq Ahmed", time: "10:00 AM – 12:00 PM", format: "Virtual" },
  { month: "FEB", day: "03", title: "Customer Service Mastery", trainer: "Nusrat Jahan", time: "2:00 PM – 4:00 PM", format: "In-person" },
];

export const attendanceTrendLabels = ["Aug 24", "Sep 24", "Oct 24", "Nov 24", "Dec 24", "Jan 25"];

export const attendanceTrendSeries: LineSeries[] = [
  { id: "attendance", label: "Attendance Rate", color: "#3b82f6", values: [55, 65, 70, 74, 80, 86] },
  { id: "target", label: "Target Rate", color: "#94a3b8", dashed: true, values: [75, 75, 75, 80, 80, 85] },
];

export const sessionQuickActions: QuickAction[] = [
  { id: "sqa-1", title: "Create Session", subtitle: "Schedule a new training session", icon: CalendarPlus, tone: "info" },
  { id: "sqa-2", title: "Assign Trainer", subtitle: "Assign a trainer or facilitator", icon: UserCog, tone: "success" },
  { id: "sqa-3", title: "Manage Attendance", subtitle: "View and update session attendance", icon: ClipboardCheck, tone: "warning" },
  { id: "sqa-4", title: "View Session Reports", subtitle: "Analyze session performance and feedback", icon: BarChart3, tone: "neutral" },
];
