import { AlertTriangle, Info, Star } from "lucide-react";
import type { StatusTone, LegendDatum } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";

export const supportSessionsStats = {
  openTickets: { value: "38", helperText: "+6%", note: "vs last week" },
  liveSessionsToday: { value: "14", note: "Active support sessions" },
  avgResponseTime: { value: "6m 18s", helperText: "-12%", note: "vs last week" },
  escalatedCases: { value: "5", note: "Requires admin attention" },
  satisfactionScore: { value: "4.8 / 5", note: "From 126 responses" },
};

export type SessionIssueType = "Login Issue" | "Video Playback" | "Course Upload" | "Certificate Issue" | "SSO Integration" | "Seat Mismatch" | "Platform Error" | "Reporting Issue";
export type SessionPriority = "Critical" | "High" | "Medium" | "Low";
export const sessionPriorityTone: Record<SessionPriority, StatusTone> = {
  Critical: "danger",
  High: "danger",
  Medium: "warning",
  Low: "success",
};

export type SessionStatus = "Open" | "In Progress" | "Escalated" | "Waiting" | "Resolved";
export const sessionStatusTone: Record<SessionStatus, StatusTone> = {
  Open: "info",
  "In Progress": "info",
  Escalated: "danger",
  Waiting: "warning",
  Resolved: "success",
};

export interface SupportSession {
  id: string;
  organization: string;
  requestor: string;
  issueType: SessionIssueType;
  assignedTo: string;
  priority: SessionPriority;
  status: SessionStatus;
  lastUpdate: string;
}

export const supportSessionRows: SupportSession[] = [
  { id: "#SS-1042", organization: "Acme Corp", requestor: "John Smith", issueType: "Login Issue", assignedTo: "Sarah Khan", priority: "High", status: "Open", lastUpdate: "10 min ago" },
  { id: "#SS-1041", organization: "GlobalTech", requestor: "Priya Sharma", issueType: "Video Playback", assignedTo: "Daniel Kim", priority: "Medium", status: "In Progress", lastUpdate: "28 min ago" },
  { id: "#SS-1040", organization: "InnovateSoft", requestor: "Michael Chen", issueType: "Course Upload", assignedTo: "Aisha Rahman", priority: "High", status: "Escalated", lastUpdate: "1 hour ago" },
  { id: "#SS-1039", organization: "BrightLearn", requestor: "Emily Davis", issueType: "Certificate Issue", assignedTo: "James Wilson", priority: "Medium", status: "Waiting", lastUpdate: "2 hours ago" },
  { id: "#SS-1038", organization: "NextStep Ltd.", requestor: "Ahmed Rahman", issueType: "SSO Integration", assignedTo: "Sarah Khan", priority: "Critical", status: "In Progress", lastUpdate: "2 hours ago" },
  { id: "#SS-1037", organization: "CareWell Health", requestor: "Lisa Martinez", issueType: "Seat Mismatch", assignedTo: "Daniel Kim", priority: "Medium", status: "Open", lastUpdate: "3 hours ago" },
  { id: "#SS-1036", organization: "Apex Manufacturing", requestor: "Robert Wilson", issueType: "Platform Error", assignedTo: "Aisha Rahman", priority: "High", status: "Resolved", lastUpdate: "4 hours ago" },
  { id: "#SS-1035", organization: "GlobalTech", requestor: "Sophia Lee", issueType: "Reporting Issue", assignedTo: "James Wilson", priority: "Low", status: "Resolved", lastUpdate: "6 hours ago" },
];

export const sessionStatusOverview: LegendDatum[] = [
  { id: "open", label: "Open", value: 38, percent: 30, color: "#3b82f6" },
  { id: "in-progress", label: "In Progress", value: 32, percent: 25, color: "#0ea5e9" },
  { id: "resolved", label: "Resolved", value: 36, percent: 29, color: "#22c55e" },
  { id: "escalated", label: "Escalated", value: 5, percent: 4, color: "#ef4444" },
  { id: "waiting", label: "Waiting", value: 15, percent: 12, color: "#f59e0b" },
];

export type LiveSupportStatus = "connected" | "waiting";
export const liveSupportDotTone: Record<LiveSupportStatus, string> = {
  connected: "bg-emerald-500",
  waiting: "bg-amber-500",
};

export interface ActiveLiveSupport {
  id: string;
  agentName: string;
  organization: string;
  startedAgo: string;
  status: LiveSupportStatus;
  actionLabel: "Join" | "View";
}

export const activeLiveSupport: ActiveLiveSupport[] = [
  { id: "1", agentName: "Sarah Khan", organization: "Acme Corp", startedAgo: "Started 12 min ago", status: "connected", actionLabel: "Join" },
  { id: "2", agentName: "Daniel Kim", organization: "GlobalTech", startedAgo: "Started 18 min ago", status: "connected", actionLabel: "Join" },
  { id: "3", agentName: "Aisha Rahman", organization: "NextStep Ltd.", startedAgo: "Started 27 min ago", status: "connected", actionLabel: "Join" },
  { id: "4", agentName: "James Wilson", organization: "BrightLearn", startedAgo: "Started 41 min ago", status: "waiting", actionLabel: "View" },
];

export interface PriorityQueueItem {
  id: string;
  title: string;
  organization: string;
  meta: string;
  priority: SessionPriority;
}

export const priorityQueue: PriorityQueueItem[] = [
  { id: "1", title: "SSO login failure", organization: "Acme Corp", meta: "Reported 12 min ago", priority: "Critical" },
  { id: "2", title: "Certificate generation issue", organization: "BrightLearn", meta: "Reported 28 min ago", priority: "High" },
  { id: "3", title: "Course upload error", organization: "InnovateSoft", meta: "Reported 1 hour ago", priority: "High" },
  { id: "4", title: "Seat count mismatch", organization: "CareWell Health", meta: "Reported 2 hours ago", priority: "Medium" },
  { id: "5", title: "Video playback problem", organization: "GlobalTech", meta: "Reported 3 hours ago", priority: "Medium" },
];

export const sessionPerformanceLabels = ["Nov 10", "Nov 11", "Nov 12", "Nov 13", "Nov 14", "Nov 15", "Nov 16"];
export const sessionPerformanceValues = [18, 15, 12, 10, 11, 14, 12];

export const recentSupportActivity: FeedItem[] = [
  { id: "1", title: "Session started", subtitle: "John Smith (Acme Corp) - Login Issue", icon: AlertTriangle, iconTone: "info", meta: "10 min ago" },
  { id: "2", title: "Escalation created", subtitle: "Michael Chen (InnovateSoft) - Course Upload", icon: AlertTriangle, iconTone: "neutral", meta: "1 hour ago" },
  { id: "3", title: "Issue resolved", subtitle: "Robert Wilson (Apex Manufacturing) - Platform Error", icon: Info, iconTone: "success", meta: "4 hours ago" },
  { id: "4", title: "Callback scheduled", subtitle: "Priya Sharma (GlobalTech) - Video Playback", icon: Star, iconTone: "neutral", meta: "5 hours ago" },
];

export type AgentAvailability = "Available" | "On a call" | "Away";
export const agentAvailabilityTone: Record<AgentAvailability, string> = {
  Available: "bg-emerald-500",
  "On a call": "bg-amber-500",
  Away: "bg-slate-400",
};

export interface AgentWorkloadRow {
  id: string;
  name: string;
  assignedSessions: number;
  resolvedToday: number;
  avgRating: number;
  availability: AgentAvailability;
}

export const agentWorkload: AgentWorkloadRow[] = [
  { id: "1", name: "Sarah Khan", assignedSessions: 8, resolvedToday: 6, avgRating: 4.9, availability: "Available" },
  { id: "2", name: "Daniel Kim", assignedSessions: 7, resolvedToday: 4, avgRating: 4.7, availability: "Available" },
  { id: "3", name: "Aisha Rahman", assignedSessions: 6, resolvedToday: 5, avgRating: 4.8, availability: "On a call" },
  { id: "4", name: "James Wilson", assignedSessions: 5, resolvedToday: 3, avgRating: 4.6, availability: "Away" },
];
