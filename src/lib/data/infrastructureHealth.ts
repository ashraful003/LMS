import {
  Network,
  Lock,
  Database,
  FolderOpen,
  Mail,
  BarChart3,
  PlayCircle,
  ShieldCheck,
  Cpu,
  MemoryStick,
  HardDrive,
  Layers,
  Share2,
  CheckCircle2,
  RefreshCw,
  AlertTriangle,
  DatabaseBackup,
  History,
  Activity,
  FileText,
  Headset,
} from "lucide-react";
import type { StatusTone } from "@/lib/types";
import type { QuickAction } from "@/components/cards/QuickActionsCard";
import type { FeedItem } from "@/components/cards/FeedCard";

export const infrastructureStats = {
  overallUptime: { value: "99.98%", helperText: "+0.01%", note: "Last 30 days" },
  activeServices: { value: "18 / 18", note: "100% healthy" },
  openIncidents: { value: "2", helperText: "+1", note: "Requires attention" },
  avgApiResponse: { value: "218 ms", helperText: "-12%", note: "Last 24 hours" },
  errorRate: { value: "0.12%", helperText: "-0.03%", note: "Last 24 hours" },
};

export type ServiceStatus = "Healthy" | "Degraded" | "Incident" | "Maintenance";
export const serviceStatusTone: Record<ServiceStatus, StatusTone> = {
  Healthy: "success",
  Degraded: "warning",
  Incident: "danger",
  Maintenance: "info",
};

export interface ServiceStatusRow {
  id: string;
  name: string;
  icon: typeof Network;
  status: ServiceStatus;
  responseTime: string;
  region: string;
  lastChecked: string;
}

export const serviceStatusRows: ServiceStatusRow[] = [
  { id: "1", name: "API Gateway", icon: Network, status: "Healthy", responseTime: "145 ms", region: "Global", lastChecked: "2 minutes ago" },
  { id: "2", name: "Authentication", icon: Lock, status: "Healthy", responseTime: "98 ms", region: "Global", lastChecked: "2 minutes ago" },
  { id: "3", name: "Database Cluster", icon: Database, status: "Degraded", responseTime: "320 ms", region: "US East", lastChecked: "3 minutes ago" },
  { id: "4", name: "File Storage", icon: FolderOpen, status: "Healthy", responseTime: "112 ms", region: "Global", lastChecked: "2 minutes ago" },
  { id: "5", name: "Notification Service", icon: Mail, status: "Healthy", responseTime: "186 ms", region: "Global", lastChecked: "4 minutes ago" },
  { id: "6", name: "Analytics Engine", icon: BarChart3, status: "Healthy", responseTime: "205 ms", region: "US East", lastChecked: "2 minutes ago" },
  { id: "7", name: "Learning Delivery", icon: PlayCircle, status: "Incident", responseTime: "1.2 s", region: "Global", lastChecked: "1 minute ago" },
  { id: "8", name: "SSO Service", icon: ShieldCheck, status: "Maintenance", responseTime: "—", region: "Global", lastChecked: "6 minutes ago" },
];

const rawUptimeValues = [
  99.2, 99.85, 99.9, 99.88, 99.92, 99.95, 99.9, 99.93, 99.96, 99.94, 99.97, 99.95,
  99.98, 99.96, 99.97, 99.95, 99.98, 99.97, 99.96, 99.98, 99.97, 99.99, 99.98, 99.97,
  99.98, 99.99, 99.98, 99.97, 99.98, 99.99, 99.98,
];
export const uptimeTrendLabels = rawUptimeValues.map((_, i) => `Oct ${i + 1}`);
export const uptimeTrendValues = rawUptimeValues;
export const uptimeTrendLastDate = "Oct 31, 2024";

export interface LoadMetric {
  id: string;
  icon: typeof Cpu;
  iconTone: StatusTone;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  trendTone: StatusTone;
  sparkline: number[];
}

export const systemLoadMetrics: LoadMetric[] = [
  { id: "cpu", icon: Cpu, iconTone: "info", label: "CPU Usage", value: "42%", trend: "-8%", trendDirection: "down", trendTone: "success", sparkline: [55, 50, 48, 52, 46, 44, 42] },
  { id: "memory", icon: MemoryStick, iconTone: "danger", label: "Memory Usage", value: "68%", trend: "+4%", trendDirection: "up", trendTone: "danger", sparkline: [58, 60, 62, 61, 64, 66, 68] },
  { id: "storage", icon: HardDrive, iconTone: "info", label: "Storage Usage", value: "56%", trend: "-2%", trendDirection: "down", trendTone: "success", sparkline: [60, 59, 58, 58, 57, 57, 56] },
  { id: "queue", icon: Layers, iconTone: "neutral", label: "Queue Processing", value: "1,240 jobs/min", trend: "+12%", trendDirection: "up", trendTone: "success", sparkline: [980, 1020, 1080, 1100, 1150, 1200, 1240] },
  { id: "network", icon: Share2, iconTone: "info", label: "Network Throughput", value: "320 Mbps", trend: "+8%", trendDirection: "up", trendTone: "success", sparkline: [270, 280, 290, 300, 305, 315, 320] },
];

export interface RegionRow {
  id: string;
  region: string;
  flag: string;
  location: string;
  uptime: string;
  status: "Healthy" | "Degraded";
  latency: string;
}

export const regionRows: RegionRow[] = [
  { id: "1", region: "US East", flag: "🇺🇸", location: "N. Virginia (us-east-1)", uptime: "99.99%", status: "Healthy", latency: "28 ms" },
  { id: "2", region: "Europe West", flag: "🇪🇺", location: "Frankfurt (eu-west-1)", uptime: "99.97%", status: "Healthy", latency: "86 ms" },
  { id: "3", region: "Asia South", flag: "🇸🇬", location: "Singapore (ap-southeast-1)", uptime: "99.96%", status: "Degraded", latency: "142 ms" },
];

export const regionStatusTone: Record<"Healthy" | "Degraded", StatusTone> = {
  Healthy: "success",
  Degraded: "warning",
};

export type IncidentSeverity = "High" | "Medium" | "Low";
export const incidentSeverityTone: Record<IncidentSeverity, StatusTone> = {
  High: "danger",
  Medium: "warning",
  Low: "info",
};

export type IncidentStatus = "Investigating" | "Monitoring" | "Open";
export const incidentStatusTone: Record<IncidentStatus, StatusTone> = {
  Investigating: "danger",
  Monitoring: "warning",
  Open: "info",
};

export interface IncidentRow {
  id: string;
  severity: IncidentSeverity;
  service: string;
  description: string;
  started: string;
  status: IncidentStatus;
}

export const incidentRows: IncidentRow[] = [
  { id: "1", severity: "High", service: "Learning Delivery", description: "Video delivery latency elevated", started: "Oct 31, 10:24 AM", status: "Investigating" },
  { id: "2", severity: "Medium", service: "Database Cluster", description: "Read replica lag detected", started: "Oct 31, 08:17 AM", status: "Monitoring" },
  { id: "3", severity: "Low", service: "Analytics Engine", description: "High memory usage (76%)", started: "Oct 31, 06:03 AM", status: "Open" },
];

export type MaintenanceImpact = "Minimal" | "Partial";
export const maintenanceImpactTone: Record<MaintenanceImpact, StatusTone> = {
  Minimal: "success",
  Partial: "warning",
};

export interface MaintenanceRow {
  id: string;
  dateTime: string;
  service: string;
  description: string;
  impact: MaintenanceImpact;
}

export const scheduledMaintenance: MaintenanceRow[] = [
  { id: "1", dateTime: "Nov 02, 2024\n01:00 AM – 03:00 AM", service: "SSO Service", description: "Version upgrade to v2.4.0", impact: "Minimal" },
  { id: "2", dateTime: "Nov 05, 2024\n02:00 AM – 04:00 AM", service: "Database Cluster", description: "Planned maintenance", impact: "Partial" },
  { id: "3", dateTime: "Nov 10, 2024\n01:00 AM – 05:00 AM", service: "File Storage", description: "Infrastructure scaling", impact: "Minimal" },
];

export const recentInfrastructureEvents: FeedItem[] = [
  { id: "1", title: "Deployment completed", subtitle: "Learning Service v3.2.1", icon: CheckCircle2, iconTone: "success", meta: "12 minutes ago" },
  { id: "2", title: "Auto-scaling triggered", subtitle: "Increased 3 instances", icon: RefreshCw, iconTone: "info", meta: "28 minutes ago" },
  { id: "3", title: "Failover recovered", subtitle: "US East (auto-recovery)", icon: AlertTriangle, iconTone: "danger", meta: "1 hour ago" },
  { id: "4", title: "Backup completed", subtitle: "Database (2.4 GB)", icon: DatabaseBackup, iconTone: "neutral", meta: "3 hours ago" },
  { id: "5", title: "Security scan completed", subtitle: "No vulnerabilities", icon: ShieldCheck, iconTone: "success", meta: "5 hours ago" },
];

export const infrastructureQuickActions: QuickAction[] = [
  { id: "1", title: "View Incident History", subtitle: "Browse past incidents and resolutions", icon: History, tone: "info" },
  { id: "2", title: "Open Monitoring Logs", subtitle: "Access system and service logs", icon: Activity, tone: "neutral" },
  { id: "3", title: "Create Support Session", subtitle: "Get help from our support team", icon: Headset, tone: "success" },
];
