import type { StatusTone, LegendDatum } from "@/lib/types";
import type { UserRole } from "@/components/common/RoleBadge";

export const userOverviewStats = {
  totalUsers: { value: "28,460", helperText: "+12%", note: "Across 7 organizations" },
  activeThisMonth: { value: "22,310", helperText: "+8%", note: "78.4% active rate" },
  organizationAdmins: { value: "320", helperText: "+5%", note: "1.1% of all users" },
  learners: { value: "26,780", helperText: "+13%", note: "94.1% of all users" },
  suspendedInactive: { value: "1,150", helperText: "-23%", note: "4.0% of all users" },
};

export type UserStatus = "Active" | "Inactive" | "Suspended";
export const userStatusTone: Record<UserStatus, StatusTone> = {
  Active: "success",
  Inactive: "neutral",
  Suspended: "danger",
};

export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  status: UserStatus;
  lastActive: string;
  coursesActivity: string;
  joinedDate: string;
}

export const platformUsers: PlatformUser[] = [
  { id: "1", name: "Sarah Chen", email: "sarah.chen@acmecorp.com", role: "Org Admin", organization: "Acme Corp", status: "Active", lastActive: "2 hours ago", coursesActivity: "12 courses", joinedDate: "Jan 12, 2024" },
  { id: "2", name: "Michael Johnson", email: "m.johnson@globaltech.com", role: "Learner", organization: "GlobalTech", status: "Active", lastActive: "4 hours ago", coursesActivity: "8 courses", joinedDate: "Mar 03, 2024" },
  { id: "3", name: "Priya Rahman", email: "priya@innovatesoft.com", role: "Instructor", organization: "InnovateSoft", status: "Active", lastActive: "1 day ago", coursesActivity: "24 courses", joinedDate: "Feb 18, 2024" },
  { id: "4", name: "Daniel Lee", email: "daniel.lee@brightlearn.com", role: "Learner", organization: "BrightLearn", status: "Inactive", lastActive: "12 days ago", coursesActivity: "3 courses", joinedDate: "Aug 21, 2024" },
  { id: "5", name: "Emily Rodriguez", email: "emily@nextstep.com", role: "Manager", organization: "NextStep Ltd.", status: "Active", lastActive: "6 hours ago", coursesActivity: "15 courses", joinedDate: "Apr 10, 2024" },
  { id: "6", name: "Taro Kim", email: "taro.kim@carewell.com", role: "Learner", organization: "CareWell Health", status: "Active", lastActive: "3 hours ago", coursesActivity: "6 courses", joinedDate: "May 14, 2024" },
  { id: "7", name: "Aisha Laurent", email: "aisha@apexmfg.com", role: "Manager", organization: "Apex Manufacturing", status: "Active", lastActive: "1 day ago", coursesActivity: "10 courses", joinedDate: "Jun 02, 2024" },
  { id: "8", name: "Ravi Bhat", email: "ravi.bhat@globaltech.com", role: "Learner", organization: "GlobalTech", status: "Suspended", lastActive: "18 days ago", coursesActivity: "2 courses", joinedDate: "Jan 26, 2024" },
];

export const TOTAL_USERS_COUNT = 28460;

export const userDistribution: LegendDatum[] = [
  { id: "learners", label: "Learners", value: 26780, percent: 94.1, color: "#2563eb" },
  { id: "org-admins", label: "Organization Admins", value: 320, percent: 1.1, color: "#8b5cf6" },
  { id: "managers", label: "Managers", value: 680, percent: 2.4, color: "#22c55e" },
  { id: "instructors", label: "Instructors", value: 420, percent: 1.5, color: "#f59e0b" },
  { id: "suspended-inactive", label: "Suspended / Inactive", value: 1150, percent: 4.0, color: "#ef4444" },
];

export type InvitationStatus = "Pending" | "Approved";
export const invitationStatusTone: Record<InvitationStatus, StatusTone> = {
  Pending: "warning",
  Approved: "success",
};

export interface AccessRequestItem {
  id: string;
  name: string;
  email: string;
  status: InvitationStatus;
  meta: string;
}

export const recentAccessRequests: AccessRequestItem[] = [
  { id: "1", name: "James Kim", email: "james.kim@acmecorp.com", status: "Pending", meta: "2 hours ago" },
  { id: "2", name: "Sophia Lee", email: "sophia.lee@brightlearn.com", status: "Pending", meta: "5 hours ago" },
  { id: "3", name: "Marcus Tan", email: "marcus.tan@nextstep.com", status: "Pending", meta: "1 day ago" },
  { id: "4", name: "Anita Patel", email: "anita.patel@carewell.com", status: "Approved", meta: "2 days ago" },
  { id: "5", name: "David Kim", email: "david.kim@innovatesoft.com", status: "Approved", meta: "3 days ago" },
];

export interface RecentlyActiveUser {
  id: string;
  name: string;
  organization: string;
  meta: string;
}

export const recentlyActiveUsers: RecentlyActiveUser[] = [
  { id: "1", name: "Sarah Chen", organization: "Acme Corp", meta: "2 hours ago" },
  { id: "2", name: "Taro Kim", organization: "CareWell Health", meta: "3 hours ago" },
  { id: "3", name: "Michael Johnson", organization: "GlobalTech", meta: "4 hours ago" },
  { id: "4", name: "Emily Rodriguez", organization: "NextStep Ltd.", meta: "6 hours ago" },
  { id: "5", name: "Priya Rahman", organization: "InnovateSoft", meta: "1 day ago" },
];

const rawDailyValues: number[] = [
  420, 380, 350, 520, 610, 480, 560, 640, 590, 700, 820, 750, 680, 900, 1050, 870,
  790, 950, 1100, 980, 860, 1020, 1150, 1080, 940, 1200, 1100, 1000, 1150, 1080, 1200,
];

export const newUsersDaily: { label: string; value: number }[] = rawDailyValues.map((value, i) => ({
  label: `Oct ${i + 1}`,
  value,
}));

export const newUsersSummary = {
  newUsersThisMonth: { value: "3,420", trend: "+18%" },
  invitedByAdmins: "1,120",
  selfRegistrations: "2,300",
};
