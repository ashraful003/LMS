import type { StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import { FileEdit, Image as ImageIcon, Globe, Award } from "lucide-react";

export const brandingTenantStats = {
  brandedTenants: { value: "18 / 24", helperText: "75% of organizations" },
  pendingReviews: { value: "3", note: "Needs approval" },
  defaultThemeUsage: { value: "6", note: "Using default theme" },
  customDomainsActive: { value: "12", helperText: "50% of branded tenants" },
};

export const fontFamilyOptions = ["Inter (Default)", "Roboto", "Poppins", "Open Sans"];
export const buttonStyleOptions = ["Rounded (Default)", "Square", "Pill"];
export const sidebarStyleOptions = ["Modern (Icons + Text)", "Compact (Icons Only)", "Classic"];
export const emailTemplateStyleOptions = ["Modern (Default)", "Classic", "Minimal"];

export type ThemeMode = "Light Mode" | "Dark Mode" | "System Default";
export const themeModeOptions: ThemeMode[] = ["Light Mode", "Dark Mode", "System Default"];

export const previewModes = ["Web", "Mobile", "Certificate"];
export const livePreviewTabs = ["Web Portal", "Mobile App", "Certificate"];

export interface GuidelineItem {
  label: string;
  value: string;
}

export const brandingGuidelines: GuidelineItem[] = [
  { label: "Logo meets recommended dimensions", value: "300 x 100px" },
  { label: "Favicon uploaded", value: "32 x 32px" },
  { label: "Color contrast meets accessibility standards", value: "AA Compliant" },
  { label: "Brand assets are optimized", value: "All good" },
  { label: "Domain is properly configured", value: "Connected" },
  { label: "Email template is valid", value: "Valid" },
  { label: "Certificate template is ready", value: "Ready" },
];

export const recentBrandingActivity: FeedItem[] = [
  { id: "1", title: "Branding updated for Acme Corp", subtitle: "Sarah Khan", icon: FileEdit, iconTone: "info", meta: "2 hours ago" },
  { id: "2", title: "Logo changed for Horizon Ltd", subtitle: "Rahul Mehta", icon: ImageIcon, iconTone: "neutral", meta: "1 day ago" },
  { id: "3", title: "Custom domain connected (lms.techvista.com)", subtitle: "Amina Rahman", icon: Globe, iconTone: "success", meta: "2 days ago" },
  { id: "4", title: "Branding published for GlobalMart", subtitle: "Platform Admin", icon: FileEdit, iconTone: "info", meta: "3 days ago" },
  { id: "5", title: "Certificate template updated for EduNext", subtitle: "Daniel Kim", icon: Award, iconTone: "warning", meta: "4 days ago" },
];

export interface BrandAssetStatusItem {
  label: string;
  used: number;
  total: number;
  percent: number;
  color: string;
}

export const brandAssetStatus: BrandAssetStatusItem[] = [
  { label: "Logos", used: 18, total: 24, percent: 75, color: "#3b82f6" },
  { label: "Favicons", used: 16, total: 24, percent: 67, color: "#0ea5e9" },
  { label: "Custom Domains", used: 12, total: 24, percent: 50, color: "#22c55e" },
  { label: "Email Templates", used: 14, total: 24, percent: 58, color: "#8b5cf6" },
  { label: "Certificate Templates", used: 10, total: 24, percent: 42, color: "#f59e0b" },
];

export interface OrgOption {
  code: string;
  name: string;
  status: "Active";
}

export const orgOptionsForBranding: OrgOption[] = [
  { code: "AC", name: "Acme Corp", status: "Active" },
  { code: "GT", name: "GlobalTech", status: "Active" },
  { code: "IS", name: "InnovateSoft", status: "Active" },
];

export const brandingStatusTone: Record<string, StatusTone> = {
  Connected: "success",
};
