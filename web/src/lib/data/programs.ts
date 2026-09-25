import type { StatCardData, StatusTone } from "@/lib/types";

export interface TrainingProgram {
  id: string;
  name: string;
  description: string;
  category: string;
  categoryColor: string;
  startDate: string;
  endDate: string;
  enrolled: number;
  completion: number;
  status: string;
  statusTone: StatusTone;
}

export const programStats: StatCardData[] = [
  { id: "total-programs", label: "Total Programs", value: "12", icon: "BookOpen", iconTone: "info", trend: { direction: "up", label: "+20% vs last month" } },
  { id: "total-enrollments", label: "Total Enrollments", value: "346", icon: "Users", iconTone: "info", trend: { direction: "up", label: "+12% vs last month" } },
  { id: "average-completion", label: "Average Completion", value: "78%", icon: "CheckCircle2", iconTone: "info", trend: { direction: "up", label: "+8% vs last month" } },
  { id: "average-rating", label: "Average Rating", value: "4.6", icon: "BarChart3", iconTone: "neutral", trend: { direction: "up", label: "+0.3 vs last month" } },
];

export const programTabs = [
  { label: "All Programs", count: 12 },
  { label: "Ongoing", count: 6 },
  { label: "Upcoming", count: 4 },
  { label: "Completed", count: 2 },
  { label: "Drafts", count: 0 },
];

export const trainingPrograms: TrainingProgram[] = [
  { id: "1", name: "Leadership Essentials", description: "Build leadership skills for future leaders", category: "Leadership", categoryColor: "bg-blue-50 text-blue-600", startDate: "01 Sep 2025", endDate: "30 Sep 2025", enrolled: 48, completion: 75, status: "Ongoing", statusTone: "success" },
  { id: "2", name: "Effective Communication", description: "Improve workplace communication", category: "Soft Skills", categoryColor: "bg-violet-50 text-violet-600", startDate: "15 Sep 2025", endDate: "15 Oct 2025", enrolled: 62, completion: 68, status: "Ongoing", statusTone: "success" },
  { id: "3", name: "Time Management", description: "Be more productive and focused", category: "Productivity", categoryColor: "bg-amber-50 text-amber-600", startDate: "01 Oct 2025", endDate: "31 Oct 2025", enrolled: 35, completion: 40, status: "Ongoing", statusTone: "warning" },
  { id: "4", name: "Workplace Safety", description: "Safety first, always", category: "Compliance", categoryColor: "bg-rose-50 text-rose-600", startDate: "10 Oct 2025", endDate: "10 Nov 2025", enrolled: 78, completion: 20, status: "Ongoing", statusTone: "danger" },
  { id: "5", name: "Diversity & Inclusion", description: "Build an inclusive workplace", category: "Culture", categoryColor: "bg-pink-50 text-pink-600", startDate: "01 Sep 2025", endDate: "30 Sep 2025", enrolled: 56, completion: 100, status: "Completed", statusTone: "info" },
  { id: "6", name: "Advanced Excel", description: "Boost your data skills", category: "Technical", categoryColor: "bg-emerald-50 text-emerald-600", startDate: "05 Nov 2025", endDate: "05 Dec 2025", enrolled: 0, completion: 0, status: "Upcoming", statusTone: "neutral" },
];
