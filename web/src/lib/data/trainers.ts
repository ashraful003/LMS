import { UserPlus, CalendarPlus, ClipboardCheck, BarChart3, CalendarClock, BookmarkPlus, Star, UserCheck2, CheckCircle2 } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export type TrainerType = "Internal" | "External" | "Guest";

export interface Trainer {
  id: string;
  name: string;
  title: string;
  type: TrainerType;
  expertise: string[];
  assignedCourses: number;
  upcomingSessions: number;
  rating: number;
  status: string;
  statusTone: StatusTone;
}

export const trainerStats: StatCardData[] = [
  { id: "total-trainers", label: "Total Trainers", value: "48", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+12% from last month" } },
  { id: "active-trainers", label: "Active Trainers", value: "42", icon: "UserCheck", iconTone: "success", helperText: "Currently active" },
  { id: "external-trainers", label: "External Trainers", value: "15", icon: "Briefcase", iconTone: "warning", helperText: "External / guest instructors" },
  { id: "average-rating", label: "Average Rating", value: "4.6", icon: "Star", iconTone: "warning", helperText: "Out of 5.0", trend: { direction: "up", label: "+0.2 from last month" } },
  { id: "upcoming-sessions", label: "Upcoming Sessions", value: "24", icon: "CalendarClock", iconTone: "info", trend: { direction: "up", label: "+33% from last month" } },
  { id: "pending-approvals", label: "Pending Approvals", value: "3", icon: "Clock", iconTone: "danger", helperText: "Trainer applications", trend: { direction: "down", label: "-40% from last month" } },
];

const typeBadgeTone: Record<TrainerType, StatusTone> = {
  Internal: "info",
  External: "warning",
  Guest: "neutral",
};

export const trainerTypeBadgeTone = typeBadgeTone;

export const trainers: Trainer[] = [
  { id: "1", name: "Dr. Arif Hossain", title: "Senior Learning Consultant", type: "Internal", expertise: ["Leadership", "Strategic Management"], assignedCourses: 4, upcomingSessions: 3, rating: 4.8, status: "Active", statusTone: "success" },
  { id: "2", name: "Sarah Khan", title: "External Leadership Coach", type: "External", expertise: ["Communication", "Executive Coaching"], assignedCourses: 6, upcomingSessions: 5, rating: 4.7, status: "Active", statusTone: "success" },
  { id: "3", name: "Tanvir Ahmed", title: "Product Trainer", type: "Internal", expertise: ["Product Management", "Agile & Scrum"], assignedCourses: 5, upcomingSessions: 2, rating: 4.5, status: "Active", statusTone: "success" },
  { id: "4", name: "Nusrat Jahan", title: "DEI & Culture Specialist", type: "External", expertise: ["Diversity & Inclusion", "Workplace Culture"], assignedCourses: 3, upcomingSessions: 1, rating: 4.6, status: "Active", statusTone: "success" },
  { id: "5", name: "Robert Chen", title: "Technology Instructor", type: "Guest", expertise: ["AI & Data Science", "Digital Transformation"], assignedCourses: 2, upcomingSessions: 4, rating: 4.4, status: "Active", statusTone: "success" },
];

export const trainerDistribution: LegendDatum[] = [
  { id: "internal", label: "Internal Trainers", value: 27, percent: 56, color: "#3b82f6" },
  { id: "external", label: "External Trainers", value: 15, percent: 31, color: "#f59e0b" },
  { id: "guest", label: "Guest Trainers", value: 6, percent: 13, color: "#8b5cf6" },
];

export const recentTrainerUpdates: FeedItem[] = [
  { id: "tu-1", avatarName: "Sarah Khan", title: "Sarah Khan", subtitle: "New session scheduled for Effective Communication", meta: "2 hours ago", icon: CalendarClock, iconTone: "success" },
  { id: "tu-2", avatarName: "Tanvir Ahmed", title: "Tanvir Ahmed", subtitle: "Course content updated: Agile Fundamentals", meta: "5 hours ago", icon: BookmarkPlus, iconTone: "info" },
  { id: "tu-3", avatarName: "Nusrat Jahan", title: "Nusrat Jahan", subtitle: "Received a new 5-star rating", meta: "1 day ago", icon: Star, iconTone: "warning" },
  { id: "tu-4", avatarName: "Robert Chen", title: "Robert Chen", subtitle: "Joined as a guest trainer", meta: "2 days ago", icon: UserCheck2, iconTone: "neutral" },
  { id: "tu-5", avatarName: "Dr. Arif Hossain", title: "Dr. Arif Hossain", subtitle: "Trainer profile updated", meta: "3 days ago", icon: CheckCircle2, iconTone: "info" },
];

export interface TopTrainer {
  name: string;
  rating: number;
  percent: number;
}

export const topPerformingTrainers: TopTrainer[] = [
  { name: "Dr. Arif Hossain", rating: 4.8, percent: 96 },
  { name: "Sarah Khan", rating: 4.7, percent: 94 },
  { name: "Nusrat Jahan", rating: 4.6, percent: 92 },
  { name: "Tanvir Ahmed", rating: 4.5, percent: 88 },
  { name: "Robert Chen", rating: 4.4, percent: 86 },
];

export interface UpcomingTrainerSession {
  month: string;
  day: string;
  title: string;
  trainer: string;
  time: string;
  format: "Virtual" | "In-person";
}

export const upcomingTrainerSessions: UpcomingTrainerSession[] = [
  { month: "MAR", day: "18", title: "Leadership in the Digital Age", trainer: "Dr. Arif Hossain", time: "10:00 AM – 12:00 PM", format: "Virtual" },
  { month: "MAR", day: "20", title: "Effective Communication Skills", trainer: "Sarah Khan", time: "2:00 PM – 4:00 PM", format: "In-person" },
  { month: "MAR", day: "22", title: "Agile Project Management", trainer: "Tanvir Ahmed", time: "11:00 AM – 1:00 PM", format: "Virtual" },
  { month: "MAR", day: "25", title: "Building Inclusive Workplaces", trainer: "Nusrat Jahan", time: "2:00 PM – 4:00 PM", format: "In-person" },
];

export const trainerQuickActions: QuickAction[] = [
  { id: "tqa-1", title: "Add Trainer", subtitle: "Add internal, external or guest trainer", icon: UserPlus, tone: "info" },
  { id: "tqa-2", title: "Assign Session", subtitle: "Assign trainers to upcoming sessions", icon: CalendarPlus, tone: "success" },
  { id: "tqa-3", title: "Review Applications", subtitle: "Manage pending trainer applications", icon: ClipboardCheck, tone: "warning", badgeCount: 3 },
  { id: "tqa-4", title: "View Performance Reports", subtitle: "Analyze trainer performance and feedback", icon: BarChart3, tone: "neutral" },
];
