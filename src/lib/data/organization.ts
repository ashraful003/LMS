import { FileEdit, MapPin, ImageIcon, Users2 } from "lucide-react";
import type { StatCardData, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";

export const orgProfileStats: StatCardData[] = [
  { id: "total-employees", label: "Total Employees", value: "860", icon: "Users2", iconTone: "success", trend: { direction: "up", label: "+12% vs. last month" } },
  { id: "departments", label: "Departments", value: "12", icon: "Building2", iconTone: "info", trend: { direction: "up", label: "+9% vs. last month" } },
  { id: "active-learners", label: "Active Learners", value: "623", icon: "GraduationCap", iconTone: "info", trend: { direction: "up", label: "+18% vs. last month" } },
  { id: "compliance-score", label: "Compliance Score", value: "98%", icon: "ShieldCheck", iconTone: "info", trend: { direction: "up", label: "+4% vs. last month" } },
  { id: "office-locations", label: "Office Locations", value: "5", icon: "Landmark", iconTone: "warning", helperText: "No change" },
  { id: "team-managers", label: "Team Managers", value: "24", icon: "Users2", iconTone: "info", trend: { direction: "up", label: "+14% vs. last month" } },
];

export interface OrganizationInfoField {
  label: string;
  value: string;
  href?: string;
  /** Renders `value` as a colored status dot + text instead of the default plain box, e.g. "Active". */
  dotTone?: StatusTone;
}

export const organizationInfoFields: OrganizationInfoField[] = [
  { label: "Organization Name", value: "Acme Corp" },
  { label: "Industry", value: "Technology" },
  { label: "Company Size", value: "501 - 1,000 employees" },
  { label: "Registration ID", value: "AC123456789" },
  { label: "Website", value: "https://www.acmecorp.com", href: "https://www.acmecorp.com" },
  { label: "Support Email", value: "hr@acmecorp.com" },
  { label: "Phone", value: "+1 (555) 123-4567" },
  { label: "Headquarters", value: "San Francisco, CA, United States" },
];

export const learningProfile = {
  defaultTimeZone: "(UTC-08:00) Pacific Time (US & Canada)",
  timeZoneOptions: ["(UTC-08:00) Pacific Time (US & Canada)", "(UTC-05:00) Eastern Time (US & Canada)", "(UTC+0:00) London", "(UTC+6:00) Dhaka"],
  language: "English (US)",
  languageOptions: ["English (US)", "English (UK)", "Spanish", "French"],
  learningYearStart: "January",
  learningYearStartOptions: ["January", "April", "July", "October"],
  autoEnrollmentEnabled: true,
  certificateNamingFormat: "{EmployeeName} - {CourseName}",
  employeeIdFormat: "AC-{####}",
};

export const brandAssets = {
  companyName: "Acme Corp",
  primaryColor: "#2563EB",
};

export interface ProfileChecklistItem {
  label: string;
  done: boolean;
}

export const profileCompletionPercent = 85;
export const profileChecklist: ProfileChecklistItem[] = [
  { label: "Basic Information", done: true },
  { label: "Learning Settings", done: true },
  { label: "Brand Assets", done: true },
  { label: "Office Locations", done: true },
  { label: "Primary Contacts", done: false },
];

export type LocationStatus = "Active" | "Inactive";

export const locationStatusTone: Record<LocationStatus, StatusTone> = {
  Active: "success",
  Inactive: "neutral",
};

export interface OfficeLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  employees: number;
  status: LocationStatus;
}

export const officeLocations: OfficeLocation[] = [
  { id: "1", name: "Headquarters", city: "San Francisco, CA", address: "100 Innovation Drive, San Francisco, CA 94105", employees: 420, status: "Active" },
  { id: "2", name: "New York Office", city: "New York, NY", address: "200 Park Avenue, New York, NY 10166", employees: 180, status: "Active" },
  { id: "3", name: "London Office", city: "London, UK", address: "Third Floor, 25 King St, London EC2V 8AA", employees: 120, status: "Active" },
  { id: "4", name: "Dhaka Office", city: "Dhaka, Bangladesh", address: "Plot 12, Gulshan Ave, Dhaka 1212", employees: 90, status: "Active" },
  { id: "5", name: "Singapore Office", city: "Singapore", address: "10 Marina Blvd, Singapore 018956", employees: 50, status: "Active" },
];

export interface PrimaryContact {
  id: string;
  role: string;
  name: string;
  email: string;
  phone: string;
}

export const primaryContacts: PrimaryContact[] = [
  { id: "pc-1", role: "HR Manager", name: "Sarah Khan", email: "sarah.khan@acmecorp.com", phone: "+1 (555) 123-4567" },
  { id: "pc-2", role: "L&D Lead", name: "Rahim Uddin", email: "rahim.uddin@acmecorp.com", phone: "+1 (555) 234-5678" },
  { id: "pc-3", role: "IT Admin", name: "Kevin Chen", email: "kevin.chen@acmecorp.com", phone: "+1 (555) 345-6789" },
  { id: "pc-4", role: "Compliance Officer", name: "Ayesha Rahman", email: "ayesha.rahman@acmecorp.com", phone: "+1 (555) 456-7890" },
];

export const recentOrganizationUpdates: FeedItem[] = [
  { id: "ou-1", title: "Company information updated", subtitle: "Organization details were modified.", icon: FileEdit, iconTone: "success", meta: "2 hours ago" },
  { id: "ou-2", title: "New office location added", subtitle: "Singapore Office was added.", icon: MapPin, iconTone: "info", meta: "1 day ago" },
  { id: "ou-3", title: "Brand assets updated", subtitle: "Logo and cover image were updated.", icon: ImageIcon, iconTone: "neutral", meta: "3 days ago" },
  { id: "ou-4", title: "Learning settings modified", subtitle: "Auto-enrollment settings updated.", icon: Users2, iconTone: "success", meta: "5 days ago" },
];

export const organizationQuickActions: QuickAction[] = [
  { id: "oqa-1", title: "Edit Organization Info", subtitle: "Update company details", icon: FileEdit, tone: "info" },
  { id: "oqa-2", title: "Manage Locations", subtitle: "Add or edit office locations", icon: MapPin, tone: "success" },
  { id: "oqa-3", title: "Update Brand Assets", subtitle: "Upload logo or cover image", icon: ImageIcon, tone: "neutral" },
  { id: "oqa-4", title: "Manage Contacts", subtitle: "Update key personnel", icon: Users2, tone: "warning" },
];
