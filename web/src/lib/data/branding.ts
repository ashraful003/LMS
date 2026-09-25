import { Image as ImageIcon, Mail, FileEdit, Palette, Save, RotateCcw } from "lucide-react";
import type { StatCardData, StatusTone } from "@/lib/types";
import type { FeedItem } from "@/components/cards/FeedCard";
import type { QuickAction } from "@/components/cards/QuickActionsCard";
import type { PrimaryContact } from "@/lib/data/organization";

export const brandingStats: StatCardData[] = [
  { id: "active-brand-theme", label: "Active Brand Theme", value: "1", icon: "Palette", iconTone: "info", helperText: "0% vs last month" },
  { id: "brand-assets", label: "Brand Assets", value: "12", icon: "Image", iconTone: "info", trend: { direction: "up", label: "+3% vs last month" } },
  { id: "custom-templates", label: "Custom Templates", value: "8", icon: "FileText", iconTone: "info", trend: { direction: "up", label: "+33% vs last month" } },
  { id: "certificate-themes", label: "Certificate Themes", value: "4", icon: "Award", iconTone: "warning", helperText: "0% vs last month" },
  { id: "email-themes", label: "Email Themes", value: "3", icon: "Mail", iconTone: "info", trend: { direction: "up", label: "+50% vs last month" } },
  { id: "brand-compliance", label: "Brand Compliance", value: "98%", icon: "ShieldCheck", iconTone: "info", trend: { direction: "up", label: "+2% vs last month" } },
];

export const brandIdentity = {
  organizationName: "Acme Corp",
  tagline: "People Learn. Progress Together.",
  primaryColor: "#2563EB",
  secondaryColor: "#0EA5E9",
  accentColor: "#8B5CF6",
  fontFamily: "Inter (Default)",
  fontFamilyOptions: ["Inter (Default)", "Roboto", "Poppins", "Open Sans"],
  buttonStyle: "Rounded",
  buttonStyleOptions: ["Rounded", "Square", "Pill"],
  iconStyle: "Filled (Default)",
  iconStyleOptions: ["Filled (Default)", "Outline", "Duotone"],
};

export interface VisualAsset {
  id: string;
  label: string;
  actionLabel: string;
  helperText: string;
  uploaded: boolean;
}

export const visualAssets: VisualAsset[] = [
  { id: "logo", label: "Company Logo", actionLabel: "Change Logo", helperText: "PNG, JPG or SVG (max 2MB) — Recommended: 400x120px", uploaded: true },
  { id: "favicon", label: "Favicon", actionLabel: "Change Favicon", helperText: "PNG, ICO (max 1MB) — Recommended: 32x32px", uploaded: true },
  { id: "cover", label: "Login / Cover Image", actionLabel: "Change Image", helperText: "JPG or PNG (max 5MB) — Recommended: 1920x600px", uploaded: true },
];

export const platformPreviewTabs = ["Login Page", "Course Card", "Certificate", "Email Header"];

export const certificateEmailBranding = {
  certificateFooterText: "People Learn. Progress Together.\nAcme Corp – A Better Tomorrow",
  certificateSignatureName: "Sarah Khan",
  emailHeaderStyle: "With Logo & Tagline",
  emailHeaderStyleOptions: ["With Logo & Tagline", "Logo Only", "Text Only"],
  emailSenderName: "Acme Corp Learning Team",
  emailTemplate: "Default Template",
  emailTemplateOptions: ["Default Template", "Modern", "Minimal"],
};

export type ThemeStatus = "Active" | "Draft" | "Archived";

export const themeStatusTone: Record<ThemeStatus, StatusTone> = {
  Active: "success",
  Draft: "warning",
  Archived: "danger",
};

export interface ThemePreset {
  id: string;
  name: string;
  colors: string[];
  description: string;
  status: ThemeStatus;
}

export const themePresets: ThemePreset[] = [
  { id: "acme-corporate", name: "Acme Corporate", colors: ["#2563EB", "#0EA5E9", "#8B5CF6"], description: "Default brand theme for all platforms", status: "Active" },
  { id: "learning-blue", name: "Learning Blue", colors: ["#2563EB", "#0EA5E9", "#94A3B8"], description: "Alternative theme for learning campaigns", status: "Draft" },
  { id: "event-special", name: "Event Special", colors: ["#1D4ED8", "#2563EB", "#38BDF8"], description: "Used for special events and webinars", status: "Active" },
  { id: "minimal-light", name: "Minimal Light", colors: ["#CBD5E1", "#94A3B8", "#64748B"], description: "Clean and minimal look", status: "Archived" },
  { id: "dark-professional", name: "Dark Professional", colors: ["#1E293B", "#0F172A", "#334155"], description: "Dark mode variant", status: "Draft" },
];

export const recentBrandUpdates: FeedItem[] = [
  { id: "bu-1", title: "Logo updated", subtitle: "by Sarah Khan", meta: "2 hours ago", icon: ImageIcon, iconTone: "info" },
  { id: "bu-2", title: "Email template modified", subtitle: "by IT Admin", meta: "1 day ago", icon: Mail, iconTone: "danger" },
  { id: "bu-3", title: 'New theme "Event Special" created', subtitle: "by Sarah Khan", meta: "2 days ago", icon: Palette, iconTone: "info" },
  { id: "bu-4", title: "Certificate template updated", subtitle: "by Compliance Officer", meta: "3 days ago", icon: FileEdit, iconTone: "neutral" },
  { id: "bu-5", title: "Brand colors changed", subtitle: "by HR Manager", meta: "5 days ago", icon: Palette, iconTone: "neutral" },
];

export const brandingQuickActions: QuickAction[] = [
  { id: "bqa-1", title: "Save Branding", subtitle: "Save current changes", icon: Save, tone: "info" },
  { id: "bqa-2", title: "Preview Theme", subtitle: "See live preview", icon: Palette, tone: "success" },
  { id: "bqa-3", title: "Upload Assets", subtitle: "Add new brand assets", icon: ImageIcon, tone: "neutral" },
  { id: "bqa-4", title: "Reset to Default", subtitle: "Revert to default theme", icon: RotateCcw, tone: "warning" },
];

export const brandingPrimaryContacts: PrimaryContact[] = [
  { id: "bpc-1", role: "HR Manager", name: "Sarah Khan", email: "sarah.khan@acmecorp.com", phone: "+1 (555) 123-4567" },
  { id: "bpc-2", role: "Design Lead", name: "Rahim Uddin", email: "rahim.uddin@acmecorp.com", phone: "+1 (555) 234-5678" },
  { id: "bpc-3", role: "Communications Lead", name: "Ayesha Rahman", email: "ayesha.rahman@acmecorp.com", phone: "+1 (555) 345-6789" },
];
