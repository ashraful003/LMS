import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  GraduationCap,
  Milestone,
  Users,
  ClipboardList,
  FileCheck2,
  BarChart3,
  Sparkles,
  Award,
  MessageSquare,
  Settings,
} from "lucide-react";

export interface TrainingNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

/**
 * Sidebar nav for the "Manage Training Programs" screen family (dark sidebar skin).
 * Items without a dedicated route yet point at `/training-programs` (this hub)
 * rather than a dead link, since only Screen 3 itself was part of the reference set.
 */
export const trainingNav: TrainingNavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Training Programs", href: "/training-programs", icon: GraduationCap },
  { label: "Learning Paths", href: "/training-programs", icon: Milestone },
  { label: "Employees", href: "/employees", icon: Users },
  { label: "Enrollments", href: "/training-programs", icon: ClipboardList },
  { label: "Assessments", href: "/assessments", icon: FileCheck2 },
  { label: "Reports & Analytics", href: "/reports", icon: BarChart3 },
  { label: "Skills & Competencies", href: "/training-programs", icon: Sparkles },
  { label: "Certificates", href: "/certificates", icon: Award },
  { label: "Feedback", href: "/training-programs", icon: MessageSquare },
  { label: "Settings", href: "/settings", icon: Settings },
];
