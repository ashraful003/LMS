import { Video, Music, FileText, PlayCircle } from "lucide-react";
import type { StatusTone, LegendDatum } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";

export const transcodingStats = {
  totalJobs: { value: "1,248", helperText: "+12%", note: "All time" },
  processingNow: { value: "18", helperText: "+3", note: "Currently running" },
  failedJobs: { value: "42", helperText: "-18%", note: "Last 7 days" },
  completedToday: { value: "362", helperText: "+24%", note: "Successfully processed" },
  avgProcessingTime: { value: "8m 24s", helperText: "-22%", note: "Per video" },
  queueHealth: { value: "Healthy", note: "All systems operational" },
};

export type MediaType = "Video" | "Audio" | "Document";
export const mediaTypeIcon: Record<MediaType, typeof Video> = {
  Video: Video,
  Audio: Music,
  Document: FileText,
};

export type JobStatus = "Processing" | "Queued" | "Completed" | "Failed" | "Paused";
export const jobStatusTone: Record<JobStatus, StatusTone> = {
  Processing: "info",
  Queued: "neutral",
  Completed: "success",
  Failed: "danger",
  Paused: "warning",
};

export type JobPriority = "High" | "Normal" | "Low";
export const jobPriorityTone: Record<JobPriority, StatusTone> = {
  High: "danger",
  Normal: "info",
  Low: "success",
};

export interface TranscodingJob {
  id: string;
  fileName: string;
  organization: string;
  mediaType: MediaType;
  resolution: string;
  status: JobStatus;
  progress: number;
  queueTime: string;
  started: string;
  estCompletion: string;
  priority: JobPriority;
}

export const transcodingJobs: TranscodingJob[] = [
  { id: "1", fileName: "Leadership_Skills.mp4", organization: "Acme Corp", mediaType: "Video", resolution: "1080p", status: "Processing", progress: 68, queueTime: "2m ago", started: "10:14 AM", estCompletion: "12 min", priority: "High" },
  { id: "2", fileName: "Product_Training.mov", organization: "GlobalTech", mediaType: "Video", resolution: "720p", status: "Queued", progress: 0, queueTime: "5m ago", started: "—", estCompletion: "28 min", priority: "Normal" },
  { id: "3", fileName: "Safety_Guidelines.mp4", organization: "InnovateSoft", mediaType: "Video", resolution: "1080p", status: "Completed", progress: 100, queueTime: "12m ago", started: "09:42 AM", estCompletion: "—", priority: "Normal" },
  { id: "4", fileName: "Onboarding_Audio.mp3", organization: "BrightLearn", mediaType: "Audio", resolution: "—", status: "Processing", progress: 42, queueTime: "18m ago", started: "10:02 AM", estCompletion: "8 min", priority: "Normal" },
  { id: "5", fileName: "Course_Intro.mp4", organization: "NextStep Ltd.", mediaType: "Video", resolution: "4K", status: "Failed", progress: 12, queueTime: "25m ago", started: "09:55 AM", estCompletion: "—", priority: "High" },
  { id: "6", fileName: "Module_3_Lesson.mp4", organization: "CareWell Health", mediaType: "Video", resolution: "1080p", status: "Paused", progress: 56, queueTime: "32m ago", started: "09:48 AM", estCompletion: "22 min", priority: "Low" },
  { id: "7", fileName: "Workshop_Recording.mov", organization: "Apex Manufacturing", mediaType: "Video", resolution: "720p", status: "Queued", progress: 0, queueTime: "41m ago", started: "—", estCompletion: "35 min", priority: "Normal" },
  { id: "8", fileName: "Interview_Full.mp4", organization: "GlobalTech", mediaType: "Video", resolution: "1080p", status: "Completed", progress: 100, queueTime: "2h ago", started: "08:32 AM", estCompletion: "—", priority: "Normal" },
  { id: "9", fileName: "Promo_Video.mp4", organization: "Acme Corp", mediaType: "Video", resolution: "4K", status: "Processing", progress: 78, queueTime: "2h ago", started: "08:15 AM", estCompletion: "6 min", priority: "High" },
  { id: "10", fileName: "Training_Slides.pdf", organization: "BrightLearn", mediaType: "Document", resolution: "—", status: "Completed", progress: 100, queueTime: "3h ago", started: "07:42 AM", estCompletion: "—", priority: "Low" },
];

export const TOTAL_JOBS_COUNT = 1248;

export const queueStatusOverview: LegendDatum[] = [
  { id: "processing", label: "Processing", value: 18, percent: 1.4, color: "#3b82f6" },
  { id: "queued", label: "Queued", value: 326, percent: 26.1, color: "#93c5fd" },
  { id: "completed", label: "Completed", value: 842, percent: 67.4, color: "#22c55e" },
  { id: "failed", label: "Failed", value: 42, percent: 3.4, color: "#ef4444" },
  { id: "paused", label: "Paused", value: 20, percent: 1.6, color: "#f59e0b" },
];

export interface RecentFailure {
  id: string;
  fileName: string;
  organization: string;
  reason: string;
  meta: string;
}

export const recentFailures: RecentFailure[] = [
  { id: "1", fileName: "Course_Intro.mp4", organization: "NextStep Ltd.", reason: "Decoding error", meta: "25m ago" },
  { id: "2", fileName: "Marketing_Video.mov", organization: "InnovateSoft", reason: "Unsupported format", meta: "1h ago" },
  { id: "3", fileName: "Webinar_Recording.mp4", organization: "CareWell Health", reason: "Network timeout", meta: "2h ago" },
  { id: "4", fileName: "Lesson_Part2.mp4", organization: "Acme Corp", reason: "Transcoding failed", meta: "4h ago" },
];

export type NodeStatus = "Healthy" | "Maintenance";
export const nodeStatusTone: Record<NodeStatus, StatusTone> = {
  Healthy: "success",
  Maintenance: "warning",
};

export interface ProcessingNode {
  id: string;
  name: string;
  region: string;
  status: NodeStatus;
  load: number;
}

export const processingNodes: ProcessingNode[] = [
  { id: "1", name: "Node-01", region: "US East", status: "Healthy", load: 72 },
  { id: "2", name: "Node-02", region: "US East", status: "Healthy", load: 65 },
  { id: "3", name: "Node-03", region: "EU West", status: "Healthy", load: 58 },
  { id: "4", name: "Node-04", region: "Asia", status: "Maintenance", load: 0 },
  { id: "5", name: "Node-05", region: "US West", status: "Healthy", load: 66 },
];

export const activeWorkers = { active: 4, total: 5, capacity: 68 };

export type ActivityEvent = "Processing started" | "Job failed" | "Job completed" | "Job queued" | "Job paused";
export const activityEventTone: Record<ActivityEvent, string> = {
  "Processing started": "bg-emerald-500",
  "Job failed": "bg-rose-500",
  "Job completed": "bg-blue-500",
  "Job queued": "bg-blue-500",
  "Job paused": "bg-amber-500",
};

export interface ActivityRow {
  id: string;
  dateTime: string;
  event: ActivityEvent;
  jobFile: string;
  organization: string;
  details: string;
}

export const recentQueueActivity: ActivityRow[] = [
  { id: "1", dateTime: "Oct 31, 2024 11:02 AM", event: "Processing started", jobFile: "Leadership_Skills.mp4", organization: "Acme Corp", details: "Processing on Node-01" },
  { id: "2", dateTime: "Oct 31, 2024 10:58 AM", event: "Job failed", jobFile: "Course_Intro.mp4", organization: "NextStep Ltd.", details: "Decoding error" },
  { id: "3", dateTime: "Oct 31, 2024 10:45 AM", event: "Job completed", jobFile: "Interview_Full.mp4", organization: "GlobalTech", details: "Completed in 6m 12s" },
  { id: "4", dateTime: "Oct 31, 2024 10:32 AM", event: "Job queued", jobFile: "Workshop_Recording.mov", organization: "Apex Manufacturing", details: "Added to queue" },
  { id: "5", dateTime: "Oct 31, 2024 10:12 AM", event: "Job paused", jobFile: "Module_3_Lesson.mp4", organization: "CareWell Health", details: "Paused by admin" },
];

export interface OutputFormat {
  id: string;
  label: string;
  icon: typeof Video;
  percent: number;
  color: string;
}

export const outputFormatBreakdown: OutputFormat[] = [
  { id: "1", label: "MP4 (H.264)", icon: Video, percent: 62, color: "#3b82f6" },
  { id: "2", label: "MP4 (H.265)", icon: Video, percent: 18, color: "#3b82f6" },
  { id: "3", label: "WebM", icon: PlayCircle, percent: 8, color: "#3b82f6" },
  { id: "4", label: "Audio (MP3)", icon: Music, percent: 6, color: "#3b82f6" },
  { id: "5", label: "Audio (AAC)", icon: Music, percent: 4, color: "#3b82f6" },
  { id: "6", label: "Others", icon: FileText, percent: 2, color: "#3b82f6" },
];
