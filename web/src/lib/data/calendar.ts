import { Video, MapPin, CalendarPlus, UserCog, Send, Download } from "lucide-react";
import type { StatCardData, LegendDatum, StatusTone } from "@/lib/types";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export type CalendarEventType =
  | "Leadership"
  | "Webinar"
  | "Compliance"
  | "Onboarding"
  | "Workshop"
  | "Assessment"
  | "Town Hall";

export const eventTypeColor: Record<CalendarEventType, { bg: string; text: string; dot: string }> = {
  Leadership: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-500" },
  Webinar: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  Compliance: { bg: "bg-rose-50", text: "text-rose-700", dot: "bg-rose-500" },
  Onboarding: { bg: "bg-violet-50", text: "text-violet-700", dot: "bg-violet-500" },
  Workshop: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
  Assessment: { bg: "bg-cyan-50", text: "text-cyan-700", dot: "bg-cyan-500" },
  "Town Hall": { bg: "bg-pink-50", text: "text-pink-700", dot: "bg-pink-500" },
};

export interface CalendarEvent {
  day: number;
  type: CalendarEventType;
  title: string;
  time: string;
  allDay?: boolean;
  hasAssignee?: boolean;
}

/** January 2025 events, keyed by day-of-month; the grid computes weekday placement from the real calendar. */
export const januaryEvents: CalendarEvent[] = [
  { day: 1, type: "Leadership", title: "Leadership", time: "10:00 AM", hasAssignee: true },
  { day: 2, type: "Webinar", title: "Webinar", time: "2:00 PM", hasAssignee: true },
  { day: 3, type: "Compliance", title: "Compliance", time: "All Day", allDay: true },
  { day: 6, type: "Onboarding", title: "Onboarding", time: "10:00 AM", hasAssignee: true },
  { day: 7, type: "Workshop", title: "Workshop", time: "2:00 PM", hasAssignee: true },
  { day: 9, type: "Assessment", title: "Assessment", time: "11:00 AM", hasAssignee: true },
  { day: 10, type: "Town Hall", title: "Town Hall", time: "3:00 PM" },
  { day: 13, type: "Webinar", title: "Webinar", time: "10:00 AM", hasAssignee: true },
  { day: 15, type: "Leadership", title: "Product Training", time: "1:00 PM", hasAssignee: true },
  { day: 16, type: "Compliance", title: "Compliance", time: "All Day", allDay: true },
  { day: 17, type: "Leadership", title: "Leadership", time: "11:00 AM", hasAssignee: true },
  { day: 20, type: "Workshop", title: "Workshop", time: "10:00 AM", hasAssignee: true },
  { day: 21, type: "Assessment", title: "Assessment", time: "2:00 PM", hasAssignee: true },
  { day: 23, type: "Onboarding", title: "Onboarding", time: "10:00 AM", hasAssignee: true },
  { day: 24, type: "Webinar", title: "Webinar", time: "3:00 PM", hasAssignee: true },
  { day: 27, type: "Town Hall", title: "Town Hall", time: "11:00 AM" },
  { day: 29, type: "Leadership", title: "Leadership", time: "10:00 AM", hasAssignee: true },
  { day: 30, type: "Workshop", title: "Workshop", time: "2:00 PM", hasAssignee: true },
];

export const calendarStats: StatCardData[] = [
  { id: "total-events", label: "Total Events", value: "42", icon: "Calendar", iconTone: "info", trend: { direction: "up", label: "+18% vs last month" } },
  { id: "upcoming-this-week", label: "Upcoming This Week", value: "8", icon: "CalendarCheck2", iconTone: "success", trend: { direction: "up", label: "+33% vs last week" } },
  { id: "virtual-sessions", label: "Virtual Sessions", value: "16", icon: "Video", iconTone: "info", trend: { direction: "up", label: "+23% vs last month" } },
  { id: "deadlines-this-month", label: "Deadlines This Month", value: "6", icon: "Clock", iconTone: "danger", trend: { direction: "up", label: "+50% vs last month" } },
  { id: "trainers-scheduled", label: "Trainers Scheduled", value: "24", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+20% vs last month" } },
  { id: "rooms-booked", label: "Rooms Booked", value: "9", icon: "Building2", iconTone: "info", trend: { direction: "up", label: "+13% vs last month" } },
];

export interface ScheduleItem {
  time: string;
  title: string;
  meta: string;
  format: "Virtual" | "Room A" | "Room B";
}

export const todaysSchedule: ScheduleItem[] = [
  { time: "10:00 AM", title: "Leadership Skills for Managers", meta: "Sarah Ahmed", format: "Virtual" },
  { time: "01:00 PM", title: "Communication for Impact", meta: "Michael Chen", format: "Room A" },
  { time: "03:00 PM", title: "Town Hall: L&D Updates", meta: "HR Team", format: "Virtual" },
];

export interface DeadlineItem {
  date: string;
  title: string;
  audience: string;
}

export const calendarDeadlines: DeadlineItem[] = [
  { date: "Jan 3", title: "Compliance Training Completion", audience: "All Departments" },
  { date: "Jan 16", title: "Data Privacy Assessment", audience: "IT & Product Teams" },
  { date: "Jan 28", title: "Code of Conduct Acknowledgement", audience: "All Employees" },
];

export const eventTypeDistribution: LegendDatum[] = [
  { id: "workshops", label: "Workshops", value: 10, percent: 24, color: "#f59e0b" },
  { id: "webinars", label: "Webinars", value: 8, percent: 19, color: "#22c55e" },
  { id: "compliance", label: "Compliance", value: 6, percent: 14, color: "#ef4444" },
  { id: "assessments", label: "Assessments", value: 5, percent: 12, color: "#06b6d4" },
  { id: "leadership", label: "Leadership", value: 5, percent: 12, color: "#3b82f6" },
  { id: "onboarding", label: "Onboarding", value: 4, percent: 10, color: "#8b5cf6" },
  { id: "town-hall", label: "Town Hall", value: 3, percent: 7, color: "#ec4899" },
];

export interface UpcomingEvent {
  id: string;
  title: string;
  trainer: string;
  dateTime: string;
  format: "Virtual" | "In-Person";
  enrolled: number;
}

export const upcomingEventsList: UpcomingEvent[] = [
  { id: "1", title: "Leadership Skills for Managers", trainer: "Sarah Ahmed", dateTime: "Jan 1, 10:00 AM", format: "Virtual", enrolled: 48 },
  { id: "2", title: "Data Analytics Workshop", trainer: "Dr. James Wilson", dateTime: "Jan 7, 2:00 PM", format: "In-Person", enrolled: 32 },
  { id: "3", title: "Effective Communication", trainer: "Michael Chen", dateTime: "Jan 13, 10:00 AM", format: "Virtual", enrolled: 56 },
  { id: "4", title: "Product Training (v2.0)", trainer: "Priya Sharma", dateTime: "Jan 15, 1:00 PM", format: "In-Person", enrolled: 28 },
  { id: "5", title: "Inclusive Leadership", trainer: "Ayesha Khan", dateTime: "Jan 29, 10:00 AM", format: "Virtual", enrolled: 41 },
];

export const eventFormatTone: Record<UpcomingEvent["format"], StatusTone> = {
  Virtual: "info",
  "In-Person": "warning",
};

export const roomUtilization = [
  { label: "Room A", value: 78 },
  { label: "Room B", value: 62 },
  { label: "Room C", value: 48 },
  { label: "Room D", value: 30 },
  { label: "Virtual", value: 18 },
];

export const calendarQuickActions: QuickAction[] = [
  { id: "cqa-1", title: "Create Event", subtitle: "Add a new learning event", icon: CalendarPlus, tone: "info" },
  { id: "cqa-2", title: "Schedule Session", subtitle: "Assign trainers & time", icon: UserCog, tone: "success" },
  { id: "cqa-3", title: "Send Reminder", subtitle: "Notify participants", icon: Send, tone: "warning" },
  { id: "cqa-4", title: "Export Calendar", subtitle: "Download or sync", icon: Download, tone: "neutral" },
];

export const scheduleFormatIcon = { Virtual: Video, "Room A": MapPin, "Room B": MapPin } as const;
