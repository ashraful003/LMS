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
