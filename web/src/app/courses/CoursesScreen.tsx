"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import {
  BookOpen,
  Layers,
  Users,
  Target,
  Monitor,
  AlertTriangle,
  Search,
  Plus,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Check,
  CheckCircle2,
  AlertCircle,
  X,
  Building2,
  LayoutGrid,
  Globe,
  ShieldCheck,
  ShieldAlert,
  GraduationCap,
  Headphones,
  Code,
  FileText,
  ClipboardList,
  BarChart3,
  Archive,
  Download,
  Edit3,
  Copy,
  Trash2,
  ExternalLink,
  Users2,
  Clock,
  Sparkles,
  ArrowUpRight,
  Filter,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { HeroBackdrop } from "@/components/layout/HeroBackdrop";
import { cn } from "@/lib/utils";

// =========================================================================
// Data Types
// =========================================================================
export type CourseCategory =
  | "Health & Safety"
  | "Leadership"
  | "Compliance"
  | "IT & Security"
  | "People & Culture"
  | "Customer Success"
  | "Technology";

export type CourseFormat = "Video" | "Blended" | "Live" | "Reading" | "Quiz/Assessment";
export type CourseStatus = "Active" | "Draft" | "Review Needed" | "Archived";

export interface CourseItem {
  id: string;
  name: string;
  category: CourseCategory;
  format: CourseFormat;
  enrolled: number;
  completionRate: number;
  status: CourseStatus;
  lastUpdated: string;
  iconType: "shield" | "leadership" | "lock" | "cyber" | "people" | "support" | "code" | "document";
  description?: string;
  duration?: string;
  instructor?: string;
}

export interface RecentUpdate {
  id: string;
  title: string;
  subtitle: string;
  timeAgo: string;
  iconType: "users" | "book" | "shield" | "alert" | "archive";
  category: CourseCategory;
}

// =========================================================================
// Initial Seed Data (matching exact mock media_1790960921441.png)
// =========================================================================
const INITIAL_COURSES: CourseItem[] = [
  {
    id: "c-1",
    name: "Workplace Safety",
    category: "Health & Safety",
    format: "Video",
    enrolled: 240,
    completionRate: 92,
    status: "Active",
    lastUpdated: "Jan 28, 2025",
    iconType: "shield",
    description: "OSHA compliant hazard awareness, ergonomic guidelines, and emergency action drills.",
    duration: "4h 30m",
    instructor: "Dr. Ronald Vance",
  },
  {
    id: "c-2",
    name: "Leadership Essentials",
    category: "Leadership",
    format: "Blended",
    enrolled: 185,
    completionRate: 78,
    status: "Active",
    lastUpdated: "Jan 20, 2025",
    iconType: "leadership",
    description: "Executive decision making, high-performing team alignment, and empathetic coaching.",
    duration: "8h 15m",
    instructor: "Sarah Jenkins",
  },
  {
    id: "c-3",
    name: "Data Privacy & Protection",
    category: "Compliance",
    format: "Video",
    enrolled: 320,
    completionRate: 85,
    status: "Active",
    lastUpdated: "Jan 18, 2025",
    iconType: "lock",
    description: "GDPR, HIPAA, and CCPA regulatory frameworks, data handling principles, and breach protocols.",
    duration: "3h 45m",
    instructor: "David Miller, Esq.",
  },
  {
    id: "c-4",
    name: "Cybersecurity Awareness",
    category: "IT & Security",
    format: "Video",
    enrolled: 410,
    completionRate: 68,
    status: "Active",
    lastUpdated: "Jan 15, 2025",
    iconType: "cyber",
    description: "Phishing prevention, password hygiene, social engineering defenses, and device security.",
    duration: "5h 20m",
    instructor: "Alex Thorne",
  },
  {
    id: "c-5",
    name: "Diversity & Inclusion",
    category: "People & Culture",
    format: "Live",
    enrolled: 160,
    completionRate: 74,
    status: "Draft",
    lastUpdated: "Jan 10, 2025",
    iconType: "people",
    description: "Unconscious bias mitigation, psychological safety, and fostering an inclusive workplace.",
    duration: "6h 00m",
    instructor: "Elena Rostova",
  },
  {
    id: "c-6",
    name: "Customer Service Mastery",
    category: "Customer Success",
    format: "Blended",
    enrolled: 290,
    completionRate: 81,
    status: "Active",
    lastUpdated: "Jan 8, 2025",
    iconType: "support",
    description: "De-escalation tactics, active listening, omni-channel support, and CSAT optimization.",
    duration: "6h 40m",
    instructor: "Marcus Aurel",
  },
  {
    id: "c-7",
    name: "Technical Skills Upgrade",
    category: "Technology",
    format: "Video",
    enrolled: 220,
    completionRate: 69,
    status: "Review Needed",
    lastUpdated: "Jan 5, 2025",
    iconType: "code",
    description: "Modern cloud paradigms, TypeScript fundamentals, and containerized deployment workflows.",
    duration: "12h 00m",
    instructor: "Chen Wei",
  },
  {
    id: "c-8",
    name: "Compliance & Ethics",
    category: "Compliance",
    format: "Reading",
    enrolled: 180,
    completionRate: 88,
    status: "Archived",
    lastUpdated: "Dec 28, 2024",
    iconType: "document",
    description: "Code of conduct, anti-corruption policies, whistleblower protection, and ethics compliance.",
    duration: "2h 30m",
    instructor: "Patricia Gomez",
  },
  // Extra seed courses for realistic pagination (pages 2, 3, 4, 5)
  {
    id: "c-9",
    name: "Project Management Foundations",
    category: "Leadership",
    format: "Blended",
    enrolled: 195,
    completionRate: 64,
    status: "Active",
    lastUpdated: "Dec 20, 2024",
    iconType: "leadership",
    description: "Agile, Scrum, and Kanban methodologies for cross-functional delivery.",
    duration: "7h 15m",
    instructor: "Liam O'Connor",
  },
  {
    id: "c-10",
    name: "Cloud Architecture on AWS",
    category: "Technology",
    format: "Video",
    enrolled: 230,
    completionRate: 62,
    status: "Active",
    lastUpdated: "Dec 15, 2024",
    iconType: "code",
    description: "Serverless lambda functions, VPC networking, and resilient infrastructure design.",
    duration: "10h 45m",
    instructor: "Chen Wei",
  },
  {
    id: "c-11",
    name: "Conflict Resolution & Negotiation",
    category: "People & Culture",
    format: "Live",
    enrolled: 140,
    completionRate: 59,
    status: "Active",
    lastUpdated: "Dec 10, 2024",
    iconType: "people",
    description: "Navigating difficult team conversations and reaching win-win outcomes.",
    duration: "4h 00m",
    instructor: "Elena Rostova",
  },
  {
    id: "c-12",
    name: "Anti-Money Laundering (AML)",
    category: "Compliance",
    format: "Reading",
    enrolled: 310,
    completionRate: 67,
    status: "Active",
    lastUpdated: "Dec 5, 2024",
    iconType: "document",
    description: "KYC protocols, transaction monitoring, and financial crime prevention.",
    duration: "3h 15m",
    instructor: "David Miller, Esq.",
  },
  {
    id: "c-13",
    name: "Advanced Python for Data Science",
    category: "Technology",
    format: "Video",
    enrolled: 175,
    completionRate: 55,
    status: "Draft",
    lastUpdated: "Nov 28, 2024",
    iconType: "code",
    description: "NumPy, Pandas, automated ETL pipelines, and statistical modeling.",
    duration: "14h 00m",
    instructor: "Sarah Jenkins",
  },
  {
    id: "c-14",
    name: "Effective Business Communication",
    category: "Leadership",
    format: "Blended",
    enrolled: 260,
    completionRate: 70,
    status: "Active",
    lastUpdated: "Nov 22, 2024",
    iconType: "leadership",
    description: "Persuasive writing, executive memos, and cross-departmental presentations.",
    duration: "5h 30m",
    instructor: "Marcus Aurel",
  },
  {
    id: "c-15",
    name: "Office Ergonomics & Wellness",
    category: "Health & Safety",
    format: "Reading",
    enrolled: 150,
    completionRate: 68,
    status: "Active",
    lastUpdated: "Nov 15, 2024",
    iconType: "shield",
    description: "Workstation setup, repetitive strain prevention, and desk health.",
    duration: "1h 45m",
    instructor: "Dr. Ronald Vance",
  },
  {
    id: "c-16",
    name: "Enterprise Account Management",
    category: "Customer Success",
    format: "Live",
    enrolled: 130,
    completionRate: 60,
    status: "Active",
    lastUpdated: "Nov 10, 2024",
    iconType: "support",
    description: "Retention strategies, stakeholder alignment, and executive reviews.",
    duration: "6h 15m",
    instructor: "Marcus Aurel",
  },
];

const INITIAL_UPDATES: RecentUpdate[] = [
  {
    id: "up-1",
    title: "Leadership Essentials updated",
    subtitle: "Content and assessment revised",
    timeAgo: "2h ago",
    iconType: "users",
    category: "Leadership",
  },
  {
    id: "up-2",
    title: "New course published",
    subtitle: "AI for Business Productivity",
    timeAgo: "5h ago",
    iconType: "book",
    category: "Technology",
  },
  {
    id: "up-3",
    title: "Cybersecurity Awareness updated",
    subtitle: "Added new simulation module",
    timeAgo: "1d ago",
    iconType: "shield",
    category: "IT & Security",
  },
  {
    id: "up-4",
    title: "Course marked for review",
    subtitle: "Technical Skills Upgrade",
    timeAgo: "2d ago",
    iconType: "alert",
    category: "Technology",
  },
  {
    id: "up-5",
    title: "Compliance & Ethics archived",
    subtitle: "Moved to archive",
    timeAgo: "3d ago",
    iconType: "archive",
    category: "Compliance",
  },
];

export default function CoursesScreen() {
  // State
  const [coursesList, setCoursesList] = useState<CourseItem[]>(INITIAL_COURSES);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [formatFilter, setFormatFilter] = useState("All Formats");
  const [statusFilter, setStatusFilter] = useState("All Statuses");

  // Selection & Sorting
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [sortMode, setSortMode] = useState<"default" | "asc" | "desc">("default");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(8);

  // Modals & Popovers
  const [addCourseModalOpen, setAddCourseModalOpen] = useState(false);
  const [selectedCourseForDetails, setSelectedCourseForDetails] = useState<CourseItem | null>(null);
  const [editingCourse, setEditingCourse] = useState<CourseItem | null>(null);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [enrollCourseId, setEnrollCourseId] = useState<string>("");
  const [categoriesModalOpen, setCategoriesModalOpen] = useState(false);
  const [reportsModalOpen, setReportsModalOpen] = useState(false);
  const [viewAllFormatsOpen, setViewAllFormatsOpen] = useState(false);
  const [viewAllUpdatesOpen, setViewAllUpdatesOpen] = useState(false);
  const [viewAllTrendOpen, setViewAllTrendOpen] = useState(false);
  const [viewAllTopCoursesOpen, setViewAllTopCoursesOpen] = useState(false);

  // Row Action Dropdown Menu
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const actionMenuRef = useRef<HTMLDivElement>(null);

  // Toast Feedback State
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "warning" } | null>(null);

  const showToast = (message: string, type: "success" | "info" | "warning" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3800);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target as Node)) {
        setActiveMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // =========================================================================
  // Reactive Filtering & Dynamic Aggregations
  // =========================================================================
  const filteredCourses = useMemo(() => {
    return coursesList
      .filter((course) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = course.name.toLowerCase().includes(q);
          const matchCat = course.category.toLowerCase().includes(q);
          const matchDesc = course.description?.toLowerCase().includes(q) ?? false;
          if (!matchName && !matchCat && !matchDesc) return false;
        }

        // Category filter
        if (categoryFilter !== "All Categories" && course.category !== categoryFilter) {
          return false;
        }

        // Format filter
        if (formatFilter !== "All Formats" && course.format !== formatFilter) {
          return false;
        }

        // Status filter
        if (statusFilter !== "All Statuses" && course.status !== statusFilter) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortMode === "asc") return a.name.localeCompare(b.name);
        if (sortMode === "desc") return b.name.localeCompare(a.name);
        return 0;
      });
  }, [coursesList, searchQuery, categoryFilter, formatFilter, statusFilter, sortMode]);

  // Dynamic Top 6 Stat Cards recalculated reactively
  const computedStats = useMemo(() => {
    const isFiltered =
      searchQuery.trim() !== "" ||
      categoryFilter !== "All Categories" ||
      formatFilter !== "All Formats" ||
      statusFilter !== "All Statuses";

    if (!isFiltered) {
      return {
        totalCourses: { value: "142", trend: "+18% from last month", isUp: true },
        activeCourses: { value: "118", trend: "+12% from last month", isUp: true },
        totalEnrollments: { value: "672", trend: "+26% from last month", isUp: true },
        completionRate: { value: "76%", trend: "+9% from last month", isUp: true },
        blendedCourses: { value: "36", trend: "+20% from last month", isUp: true },
        overdueCourses: { value: "8", trend: "+2 from last month", isDanger: true },
      };
    }

    // Dynamic stats derived from the active filtered subset
    const totalCount = filteredCourses.length;
    const activeCount = filteredCourses.filter((c) => c.status === "Active").length;
    const totalEnrollments = filteredCourses.reduce((acc, c) => acc + c.enrolled, 0);
    const avgCompletion =
      totalCount > 0 ? Math.round(filteredCourses.reduce((acc, c) => acc + c.completionRate, 0) / totalCount) : 0;
    const blendedCount = filteredCourses.filter((c) => c.format === "Blended").length;
    const reviewOrOverdue = filteredCourses.filter((c) => c.status === "Review Needed").length;

    return {
      totalCourses: {
        value: totalCount.toString(),
        trend: `${totalCount} matching filters`,
        isUp: true,
      },
      activeCourses: {
        value: activeCount.toString(),
        trend: `${Math.round((activeCount / (totalCount || 1)) * 100)}% of filtered`,
        isUp: true,
      },
      totalEnrollments: {
        value: totalEnrollments.toLocaleString(),
        trend: "Active learners",
        isUp: true,
      },
      completionRate: {
        value: `${avgCompletion}%`,
        trend: "Cohort average",
        isUp: avgCompletion >= 70,
      },
      blendedCourses: {
        value: blendedCount.toString(),
        trend: `${Math.round((blendedCount / (totalCount || 1)) * 100)}% blended`,
        isUp: true,
      },
      overdueCourses: {
        value: reviewOrOverdue.toString(),
        trend: reviewOrOverdue > 0 ? "Requires review" : "All on track",
        isDanger: reviewOrOverdue > 0,
      },
    };
  }, [filteredCourses, searchQuery, categoryFilter, formatFilter, statusFilter]);

  // Dynamic Course Format Distribution Donut Chart
  const computedFormatDistribution = useMemo(() => {
    const isFiltered =
      searchQuery.trim() !== "" ||
      categoryFilter !== "All Categories" ||
      formatFilter !== "All Formats" ||
      statusFilter !== "All Statuses";

    if (!isFiltered) {
      return {
        total: 142,
        formats: [
          { label: "Video", count: 48, percent: 34, color: "#3b82f6" },
          { label: "Blended", count: 36, percent: 25, color: "#22c55e" },
          { label: "Live", count: 24, percent: 17, color: "#8b5cf6" },
          { label: "Reading", count: 20, percent: 14, color: "#f59e0b" },
          { label: "Quiz/Assessment", count: 14, percent: 10, color: "#eab308" },
        ],
      };
    }

    const counts: Record<CourseFormat, number> = {
      Video: 0,
      Blended: 0,
      Live: 0,
      Reading: 0,
      "Quiz/Assessment": 0,
    };

    filteredCourses.forEach((c) => {
      if (counts[c.format] !== undefined) counts[c.format]++;
    });

    const total = filteredCourses.length || 1;
    const formats = [
      { label: "Video", count: counts.Video, percent: Math.round((counts.Video / total) * 100), color: "#3b82f6" },
      { label: "Blended", count: counts.Blended, percent: Math.round((counts.Blended / total) * 100), color: "#22c55e" },
      { label: "Live", count: counts.Live, percent: Math.round((counts.Live / total) * 100), color: "#8b5cf6" },
      { label: "Reading", count: counts.Reading, percent: Math.round((counts.Reading / total) * 100), color: "#f59e0b" },
      {
        label: "Quiz/Assessment",
        count: counts["Quiz/Assessment"],
        percent: Math.round((counts["Quiz/Assessment"] / total) * 100),
        color: "#eab308",
      },
    ];

    return { total: filteredCourses.length, formats };
  }, [filteredCourses, searchQuery, categoryFilter, formatFilter, statusFilter]);

  // Dynamic Top Performing Courses
  const computedTopCourses = useMemo(() => {
    const list = filteredCourses
      .filter((c) => c.status !== "Archived")
      .sort((a, b) => b.completionRate - a.completionRate);
    return list.slice(0, 5);
  }, [filteredCourses]);

  // Dynamic Course Completion Trend
  const computedCompletionTrend = useMemo(() => {
    const baseAvg =
      filteredCourses.length > 0
        ? Math.round(filteredCourses.reduce((acc, c) => acc + c.completionRate, 0) / filteredCourses.length)
        : 76;

    return [
      { label: "Aug 24", value: Math.max(30, baseAvg - 22) },
      { label: "Sep 24", value: Math.max(35, baseAvg - 16) },
      { label: "Oct 24", value: Math.max(45, baseAvg - 11) },
      { label: "Nov 24", value: Math.max(50, baseAvg - 7) },
      { label: "Dec 24", value: Math.max(55, baseAvg - 4) },
      { label: "Jan 25", value: baseAvg },
    ];
  }, [filteredCourses]);

  // Dynamic Recent Updates
  const computedUpdates = useMemo(() => {
    if (categoryFilter === "All Categories") return INITIAL_UPDATES;
    const match = INITIAL_UPDATES.filter((u) => u.category === categoryFilter);
    return match.length > 0 ? match : INITIAL_UPDATES.slice(0, 3);
  }, [categoryFilter]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / rowsPerPage));
  const paginatedCourses = useMemo(() => {
    const from = (currentPage - 1) * rowsPerPage;
    return filteredCourses.slice(from, from + rowsPerPage);
  }, [filteredCourses, currentPage, rowsPerPage]);

  // Reset to page 1 on filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, categoryFilter, formatFilter, statusFilter]);

  // Checkbox handlers
  const allCurrentSelected =
    paginatedCourses.length > 0 && paginatedCourses.every((c) => selectedIds.has(c.id));

  const toggleSelectAll = () => {
    if (allCurrentSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginatedCourses.map((c) => c.id)));
    }
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Actions
  const handleExportCSV = () => {
    const headers = "Course Name,Category,Format,Enrolled,Completion Rate,Status,Last Updated\n";
    const rows = filteredCourses
      .map(
        (c) =>
          `"${c.name}","${c.category}","${c.format}",${c.enrolled},${c.completionRate}%,"${c.status}","${c.lastUpdated}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `courses-catalog-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${filteredCourses.length} courses to CSV.`, "success");
  };

  const handleChangeStatus = (courseId: string, newStatus: CourseStatus) => {
    setCoursesList((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, status: newStatus } : c))
    );
    setActiveMenuId(null);
    showToast(`Updated course status to "${newStatus}".`, "info");
  };

  const handleDuplicateCourse = (course: CourseItem) => {
    const newCourse: CourseItem = {
      ...course,
      id: `c-${Date.now()}`,
      name: `${course.name} (Copy)`,
      enrolled: 0,
      completionRate: 0,
      status: "Draft",
      lastUpdated: "Just now",
    };
    setCoursesList((prev) => [newCourse, ...prev]);
    setActiveMenuId(null);
    showToast(`Duplicated "${course.name}" as a draft.`, "success");
  };

  const handleDeleteCourse = (courseId: string, courseName: string) => {
    setCoursesList((prev) => prev.filter((c) => c.id !== courseId));
    setActiveMenuId(null);
    showToast(`Deleted course "${courseName}".`, "warning");
  };

  return (
    <AppShell
      screenLabel="Screen 6"
      showHeaderTitle={true}
      headerTitle="Organization Dashboard"
      headerBadge="Organization Admin / HR-L&D — Screen 6"
      searchPlaceholder="Search employees, courses, departments, or anything..."
      navVariant="standardOrg"
      sidebarFooter={["People develop people. Together.", "Learn · Grow · Perform"]}
      user={{
        name: "HR-L&D Manager",
        org: "Acme Corp",
        avatarUrl: "/images/niloy-avatar.png",
      }}
      notificationCount={3}
    >
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl animate-in fade-in slide-in-from-top-3 duration-200">
          {toast.type === "success" && <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-none" />}
          {toast.type === "warning" && <AlertCircle className="h-5 w-5 text-amber-500 flex-none" />}
          {toast.type === "info" && <CheckCircle2 className="h-5 w-5 text-blue-600 flex-none" />}
          <span className="text-xs font-semibold text-slate-800">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-2 text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Page Hero Banner matching exact Screen 6 mock */}
      <div className="relative overflow-hidden rounded-2xl border border-[#dce9fd] bg-[linear-gradient(90deg,#edf4ff_0%,#e9f2ff_50%,#e3eefd_100%)] p-6 sm:p-7 shadow-[0_1px_3px_rgba(15,27,61,0.04)] text-[#0a1636]">
        <HeroBackdrop />
        <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#0f1b3d]">
                Courses
              </h1>
              <span className="rounded-full border border-blue-200 bg-white/80 px-3 py-0.5 text-xs font-semibold text-[#1a5cff] shadow-2xs backdrop-blur-xs">
                Organization Admin / HR-L&D — Screen 6
              </span>
            </div>
            <p className="mt-1.5 text-xs sm:text-[13.5px] text-[#33476b]">
              Manage course catalog, enrollments, completion, formats, and learning performance across the organization.
            </p>
            <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#243b67]">
              <span className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-[#1a5cff]" />
                Acme Corp
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-[#1a5cff]" />
                860 employees
              </span>
              <span className="flex items-center gap-1.5">
                <LayoutGrid className="h-4 w-4 text-[#1a5cff]" />
                12 departments
              </span>
              <span className="flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-[#1a5cff]" />
                Stronger teams, brighter tomorrow
              </span>
            </div>
          </div>

          <div className="relative text-right max-w-[220px] lg:pr-3">
            <p className="text-xs sm:text-[13px] font-semibold leading-relaxed text-[#1a3a6b]">
              Investing in people today for a brighter tomorrow.
            </p>
            <div className="mt-2.5 ml-auto h-0.5 w-12 rounded-full bg-[#1a5cff]" />
          </div>
        </div>
      </div>

      {/* Top 6 Metric Stat Cards (Row 1) */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-6">
        {/* Card 1: Total Courses */}
        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 sm:p-4 shadow-[0_1px_3px_rgba(15,27,61,0.04)]">
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 flex-none items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-slate-500 whitespace-nowrap">Total Courses</p>
            <div className="mt-0.5 flex items-baseline">
              <span className="text-2xl font-bold text-slate-900 tracking-tight whitespace-nowrap">
                {computedStats.totalCourses.value}
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-emerald-600 whitespace-nowrap flex items-center gap-0.5">
              <span>↑</span>
              <span>{computedStats.totalCourses.trend}</span>
            </p>
          </div>
        </div>

        {/* Card 2: Active Courses */}
        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 sm:p-4 shadow-[0_1px_3px_rgba(15,27,61,0.04)]">
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 flex-none items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Layers className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-slate-500 whitespace-nowrap">Active Courses</p>
            <div className="mt-0.5 flex items-baseline">
              <span className="text-2xl font-bold text-slate-900 tracking-tight whitespace-nowrap">
                {computedStats.activeCourses.value}
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-emerald-600 whitespace-nowrap flex items-center gap-0.5">
              <span>↑</span>
              <span>{computedStats.activeCourses.trend}</span>
            </p>
          </div>
        </div>

        {/* Card 3: Total Enrollments */}
        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 sm:p-4 shadow-[0_1px_3px_rgba(15,27,61,0.04)]">
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 flex-none items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Users className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-slate-500 whitespace-nowrap">Total Enrollments</p>
            <div className="mt-0.5 flex items-baseline">
              <span className="text-2xl font-bold text-slate-900 tracking-tight whitespace-nowrap">
                {computedStats.totalEnrollments.value}
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-emerald-600 whitespace-nowrap flex items-center gap-0.5">
              <span>↑</span>
              <span>{computedStats.totalEnrollments.trend}</span>
            </p>
          </div>
        </div>

        {/* Card 4: Completion Rate */}
        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 sm:p-4 shadow-[0_1px_3px_rgba(15,27,61,0.04)]">
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 flex-none items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Target className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-slate-500 whitespace-nowrap">Completion Rate</p>
            <div className="mt-0.5 flex items-baseline">
              <span className="text-2xl font-bold text-slate-900 tracking-tight whitespace-nowrap">
                {computedStats.completionRate.value}
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-emerald-600 whitespace-nowrap flex items-center gap-0.5">
              <span>↑</span>
              <span>{computedStats.completionRate.trend}</span>
            </p>
          </div>
        </div>

        {/* Card 5: Blended Courses */}
        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 sm:p-4 shadow-[0_1px_3px_rgba(15,27,61,0.04)]">
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 flex-none items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Monitor className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-slate-500 whitespace-nowrap">Blended Courses</p>
            <div className="mt-0.5 flex items-baseline">
              <span className="text-2xl font-bold text-slate-900 tracking-tight whitespace-nowrap">
                {computedStats.blendedCourses.value}
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-emerald-600 whitespace-nowrap flex items-center gap-0.5">
              <span>↑</span>
              <span>{computedStats.blendedCourses.trend}</span>
            </p>
          </div>
        </div>

        {/* Card 6: Overdue Courses */}
        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 sm:p-4 shadow-[0_1px_3px_rgba(15,27,61,0.04)]">
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 flex-none items-center justify-center rounded-xl bg-rose-50 text-rose-600">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-slate-500 whitespace-nowrap">Overdue Courses</p>
            <div className="mt-0.5 flex items-baseline">
              <span className="text-2xl font-bold text-slate-900 tracking-tight whitespace-nowrap">
                {computedStats.overdueCourses.value}
              </span>
            </div>
            <p
              className={cn(
                "text-[10px] sm:text-[11px] font-semibold whitespace-nowrap flex items-center gap-0.5",
                computedStats.overdueCourses.isDanger ? "text-rose-600" : "text-emerald-600"
              )}
            >
              <span>↑</span>
              <span>{computedStats.overdueCourses.trend}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Main 2-Column Grid: Left (Directory + Subgrid) & Right (Donut, Updates, Actions) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_310px]">
        {/* Left Column: Course Directory + Bottom Subgrid */}
        <div className="min-w-0 flex flex-col gap-5">
          {/* Card 1: Course Directory Card */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,27,61,0.04)] flex flex-col">
            {/* Header: Title and Add Course Button */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <h2 className="text-base font-bold text-[#0f1b3d]">Course Directory</h2>
              <button
                type="button"
                onClick={() => setAddCourseModalOpen(true)}
                className="flex items-center gap-1.5 rounded-lg bg-[#1a5cff] px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add Course
              </button>
            </div>

            {/* Filter Bar: Search + Category + Format + Status */}
            <div className="flex flex-wrap items-center gap-2 pb-4">
              {/* Search input */}
              <div className="relative flex-1 min-w-[180px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses, categories, or keywords..."
                  className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-700 placeholder-slate-400 focus:border-blue-500 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Categories Filter */}
              <div className="relative flex-none">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="h-8 appearance-none rounded-lg border border-slate-200 bg-white py-1 pl-2.5 pr-7 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="All Categories">All Categories</option>
                  <option value="Health & Safety">Health & Safety</option>
                  <option value="Leadership">Leadership</option>
                  <option value="Compliance">Compliance</option>
                  <option value="IT & Security">IT & Security</option>
                  <option value="People & Culture">People & Culture</option>
                  <option value="Customer Success">Customer Success</option>
                  <option value="Technology">Technology</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              </div>

              {/* Formats Filter */}
              <div className="relative flex-none">
                <select
                  value={formatFilter}
                  onChange={(e) => setFormatFilter(e.target.value)}
                  className="h-8 appearance-none rounded-lg border border-slate-200 bg-white py-1 pl-2.5 pr-7 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="All Formats">All Formats</option>
                  <option value="Video">Video</option>
                  <option value="Blended">Blended</option>
                  <option value="Live">Live</option>
                  <option value="Reading">Reading</option>
                  <option value="Quiz/Assessment">Quiz/Assessment</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              </div>

              {/* Statuses Filter */}
              <div className="relative flex-none">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-8 appearance-none rounded-lg border border-slate-200 bg-white py-1 pl-2.5 pr-7 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="All Statuses">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Review Needed">Review Needed</option>
                  <option value="Archived">Archived</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              </div>

              {/* Clear Filters Button if any active */}
              {(categoryFilter !== "All Categories" ||
                formatFilter !== "All Formats" ||
                statusFilter !== "All Statuses" ||
                searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter("All Categories");
                    setFormatFilter("All Formats");
                    setStatusFilter("All Statuses");
                    setSearchQuery("");
                  }}
                  className="h-8 flex-none rounded-lg bg-slate-100 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 cursor-pointer"
                  title="Reset all filters"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Bulk Selection Bar if rows selected */}
            {selectedIds.size > 0 && (
              <div className="mb-3 flex items-center justify-between rounded-xl bg-blue-50/90 border border-blue-200 px-3.5 py-2 text-xs">
                <span className="font-semibold text-blue-900">
                  {selectedIds.size} course{selectedIds.size > 1 ? "s" : ""} selected
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCoursesList((prev) =>
                        prev.map((c) => (selectedIds.has(c.id) ? { ...c, status: "Active" } : c))
                      );
                      showToast(`Marked ${selectedIds.size} courses as Active.`, "success");
                    }}
                    className="rounded bg-white px-2.5 py-1 font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50"
                  >
                    Mark Active
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCoursesList((prev) =>
                        prev.map((c) => (selectedIds.has(c.id) ? { ...c, status: "Archived" } : c))
                      );
                      showToast(`Archived ${selectedIds.size} courses.`, "info");
                    }}
                    className="rounded bg-white px-2.5 py-1 font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50"
                  >
                    Archive
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIds(new Set())}
                    className="font-semibold text-blue-600 hover:underline px-1"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}

            {/* Courses Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold text-slate-500">
                    <th className="py-2.5 pl-2.5 pr-1 w-6">
                      <input
                        type="checkbox"
                        checked={allCurrentSelected}
                        onChange={toggleSelectAll}
                        className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        aria-label="Select all current courses"
                      />
                    </th>
                    <th className="py-2.5 px-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSortMode((prev) => (prev === "default" ? "asc" : prev === "asc" ? "desc" : "default"));
                        }}
                        className="flex items-center gap-1 font-semibold text-slate-700 hover:text-blue-600 cursor-pointer"
                      >
                        <span>Course Name</span>
                        <span className={cn("text-xs font-bold leading-none text-[#1a5cff]")}>
                          {sortMode === "desc" ? "↓" : "↑"}
                        </span>
                      </button>
                    </th>
                    <th className="py-2.5 px-1.5">Category</th>
                    <th className="py-2.5 px-1">Format</th>
                    <th className="py-2.5 px-1 text-center">Enrolled</th>
                    <th className="py-2.5 px-1.5">Completion Rate</th>
                    <th className="py-2.5 px-1.5">Status</th>
                    <th className="py-2.5 px-1.5 whitespace-nowrap">Last Updated</th>
                    <th className="py-2.5 pl-1 pr-2.5 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedCourses.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-8 text-center text-slate-500">
                        No courses match the selected search or filters.
                      </td>
                    </tr>
                  ) : (
                    paginatedCourses.map((course) => (
                      <tr key={course.id} className="hover:bg-slate-50/80 transition-colors">
                        {/* Checkbox */}
                        <td className="py-2 pl-2.5 pr-1 w-6">
                          <input
                            type="checkbox"
                            checked={selectedIds.has(course.id)}
                            onChange={() => toggleSelectRow(course.id)}
                            className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                            aria-label={`Select ${course.name}`}
                          />
                        </td>

                        {/* Course Name with Icon */}
                        <td className="py-2 px-1.5 font-medium text-slate-900 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setSelectedCourseForDetails(course)}
                            className="flex items-center gap-1.5 hover:text-blue-600 text-left group cursor-pointer"
                          >
                            {/* Icon badge matching exact mock */}
                            {course.iconType === "shield" && (
                              <div className="flex h-5.5 w-5.5 flex-none items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
                                <ShieldCheck className="h-3.5 w-3.5" />
                              </div>
                            )}
                            {course.iconType === "leadership" && (
                              <div className="flex h-5.5 w-5.5 flex-none items-center justify-center rounded-md bg-purple-50 text-purple-600">
                                <Users2 className="h-3.5 w-3.5" />
                              </div>
                            )}
                            {course.iconType === "lock" && (
                              <div className="flex h-5.5 w-5.5 flex-none items-center justify-center rounded-md bg-sky-50 text-sky-600">
                                <ShieldCheck className="h-3.5 w-3.5" />
                              </div>
                            )}
                            {course.iconType === "cyber" && (
                              <div className="flex h-5.5 w-5.5 flex-none items-center justify-center rounded-md bg-amber-50 text-amber-600">
                                <ShieldAlert className="h-3.5 w-3.5" />
                              </div>
                            )}
                            {course.iconType === "people" && (
                              <div className="flex h-5.5 w-5.5 flex-none items-center justify-center rounded-md bg-rose-50 text-rose-500">
                                <Users className="h-3.5 w-3.5" />
                              </div>
                            )}
                            {course.iconType === "support" && (
                              <div className="flex h-5.5 w-5.5 flex-none items-center justify-center rounded-md bg-teal-50 text-teal-600">
                                <Headphones className="h-3.5 w-3.5" />
                              </div>
                            )}
                            {course.iconType === "code" && (
                              <div className="flex h-5.5 w-5.5 flex-none items-center justify-center rounded-md bg-blue-50 text-blue-600">
                                <Code className="h-3.5 w-3.5" />
                              </div>
                            )}
                            {course.iconType === "document" && (
                              <div className="flex h-5.5 w-5.5 flex-none items-center justify-center rounded-md bg-purple-50 text-purple-600">
                                <FileText className="h-3.5 w-3.5" />
                              </div>
                            )}

                            <span className="font-semibold text-slate-800 text-xs whitespace-nowrap group-hover:text-blue-600">
                              {course.name}
                            </span>
                          </button>
                        </td>

                        {/* Category */}
                        <td className="py-2 px-1.5 text-slate-600 text-xs whitespace-nowrap">{course.category}</td>

                        {/* Format */}
                        <td className="py-2 px-1 text-slate-600 text-xs whitespace-nowrap">{course.format}</td>

                        {/* Enrolled */}
                        <td className="py-2 px-1 text-slate-700 font-medium text-center text-xs whitespace-nowrap">
                          {course.enrolled}
                        </td>

                        {/* Completion Rate with Progress Bar */}
                        <td className="py-2 px-1.5 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-slate-800 text-[11px] w-7">
                              {course.completionRate}%
                            </span>
                            <div className="h-2 w-14 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[#1a5cff] transition-all duration-300"
                                style={{ width: `${course.completionRate}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Status Badge */}
                        <td className="py-2 px-1.5 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={cn(
                                "h-2 w-2 rounded-full",
                                course.status === "Active" && "bg-emerald-500",
                                course.status === "Draft" && "bg-slate-400",
                                course.status === "Review Needed" && "bg-amber-500",
                                course.status === "Archived" && "bg-slate-500"
                              )}
                            />
                            <span
                              className={cn(
                                "text-xs font-medium",
                                course.status === "Active" && "text-emerald-700",
                                course.status === "Draft" && "text-slate-600",
                                course.status === "Review Needed" && "text-amber-700",
                                course.status === "Archived" && "text-slate-500"
                              )}
                            >
                              {course.status}
                            </span>
                          </div>
                        </td>

                        {/* Last Updated */}
                        <td className="py-2 px-1.5 text-slate-500 text-xs whitespace-nowrap">{course.lastUpdated}</td>

                        {/* Actions Dropdown */}
                        <td className="py-2 pl-1 pr-2.5 text-center relative whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              setActiveMenuId((curr) => (curr === course.id ? null : course.id))
                            }
                            className="inline-flex items-center justify-center text-[#1a5cff] hover:text-blue-700 font-bold tracking-widest text-sm px-1 py-0.5 rounded cursor-pointer leading-none"
                            aria-label={`Actions for ${course.name}`}
                          >
                            •••
                          </button>

                          {/* Action Dropdown Menu */}
                          {activeMenuId === course.id && (
                            <div
                              ref={actionMenuRef}
                              className="absolute right-4 top-8 z-30 w-44 rounded-xl border border-slate-100 bg-white py-1.5 shadow-xl text-left text-xs animate-in fade-in duration-100"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedCourseForDetails(course);
                                  setActiveMenuId(null);
                                }}
                                className="flex w-full items-center gap-2 px-3 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                              >
                                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                                View Details
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingCourse(course);
                                  setActiveMenuId(null);
                                }}
                                className="flex w-full items-center gap-2 px-3 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                              >
                                <Edit3 className="h-3.5 w-3.5 text-slate-400" />
                                Edit Course
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setEnrollCourseId(course.id);
                                  setEnrollModalOpen(true);
                                  setActiveMenuId(null);
                                }}
                                className="flex w-full items-center gap-2 px-3 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                              >
                                <Users className="h-3.5 w-3.5 text-slate-400" />
                                Manage Enrollments
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDuplicateCourse(course)}
                                className="flex w-full items-center gap-2 px-3 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                              >
                                <Copy className="h-3.5 w-3.5 text-slate-400" />
                                Duplicate
                              </button>
                              <div className="my-1 border-t border-slate-100" />
                              <div className="px-3 py-1 text-[10px] font-bold uppercase text-slate-400">Status</div>
                              {(["Active", "Draft", "Review Needed", "Archived"] as CourseStatus[]).map((st) => (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={() => handleChangeStatus(course.id, st)}
                                  className={cn(
                                    "flex w-full items-center justify-between px-3 py-1 text-slate-600 hover:bg-slate-50",
                                    course.status === st && "font-bold text-blue-600"
                                  )}
                                >
                                  <span>{st}</span>
                                  {course.status === st && <Check className="h-3 w-3" />}
                                </button>
                              ))}
                              <div className="my-1 border-t border-slate-100" />
                              <button
                                type="button"
                                onClick={() => handleDeleteCourse(course.id, course.name)}
                                className="flex w-full items-center gap-2 px-3 py-1.5 text-rose-600 hover:bg-rose-50"
                              >
                                <Trash2 className="h-3.5 w-3.5 text-rose-500" />
                                Delete Course
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer matching exact mock */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <span>
                Showing {filteredCourses.length > 0 ? (currentPage - 1) * rowsPerPage + 1 : 0}–
                {Math.min(currentPage * rowsPerPage, filteredCourses.length)} of{" "}
                {searchQuery.trim() !== "" ||
                categoryFilter !== "All Categories" ||
                formatFilter !== "All Formats" ||
                statusFilter !== "All Statuses"
                  ? filteredCourses.length
                  : 142}{" "}
                courses
              </span>

              {/* Number Buttons: < 1 2 3 4 5 > */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>

                {[1, 2, 3, 4, 5].map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setCurrentPage(pageNumber)}
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                      currentPage === pageNumber
                        ? "bg-[#1a5cff] text-white shadow-2xs"
                        : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                    )}
                  >
                    {pageNumber}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(5, p + 1))}
                  disabled={currentPage === 5}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Rows Per Page */}
              <div className="flex items-center gap-2">
                <span>Rows per page</span>
                <div className="relative">
                  <select
                    value={rowsPerPage}
                    onChange={(e) => setRowsPerPage(Number(e.target.value))}
                    className="h-7 appearance-none rounded-lg border border-slate-200 bg-white py-0.5 pl-2.5 pr-6 text-xs font-medium text-slate-700 focus:outline-none cursor-pointer"
                  >
                    <option value={8}>8</option>
                    <option value={16}>16</option>
                    <option value={24}>24</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Subgrid: Course Completion Trend (Left) & Top Performing Courses (Right) */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Card B1: Course Completion Trend */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,27,61,0.04)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <h3 className="text-sm font-bold text-[#0f1b3d]">Course Completion Trend</h3>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setViewAllTrendOpen(true)}
                      className="text-xs font-semibold text-[#1a5cff] hover:underline cursor-pointer"
                    >
                      View all
                    </button>
                    <span className="rounded-full bg-[#1a5cff] px-2.5 py-0.5 text-xs font-bold text-white shadow-2xs">
                      {computedStats.completionRate.value}
                    </span>
                  </div>
                </div>
              </div>

              {/* Line Chart SVG */}
              <div className="w-full pt-2">
                <div className="grid grid-cols-[30px_1fr] gap-2 items-center">
                  {/* Y Axis Labels */}
                  <div className="flex flex-col justify-between h-36 text-[10px] text-slate-400 text-right font-medium py-1">
                    <span>100%</span>
                    <span>75%</span>
                    <span>50%</span>
                    <span>25%</span>
                    <span>0%</span>
                  </div>

                  {/* Chart SVG */}
                  <div className="relative h-36 w-full">
                    {/* Horizontal Grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none py-1">
                      <div className="border-b border-slate-100 w-full" />
                      <div className="border-b border-slate-100 w-full" />
                      <div className="border-b border-slate-100 w-full" />
                      <div className="border-b border-slate-100 w-full" />
                      <div className="border-b border-slate-200 w-full" />
                    </div>

                    <svg viewBox="0 0 500 130" preserveAspectRatio="none" className="h-full w-full relative z-10">
                      <defs>
                        <linearGradient id="coursesCompletionGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {(() => {
                        const points = computedCompletionTrend.map((d, index) => {
                          const x = 20 + index * 92;
                          const y = 125 - (d.value / 100) * 115;
                          return { x, y, value: d.value };
                        });

                        const pathD = points.reduce((acc, p, i) => {
                          if (i === 0) return `M ${p.x} ${p.y}`;
                          return `${acc} L ${p.x} ${p.y}`;
                        }, "");

                        const areaD = `${pathD} L ${points[points.length - 1].x} 125 L ${points[0].x} 125 Z`;

                        return (
                          <>
                            <path d={areaD} fill="url(#coursesCompletionGradient)" />
                            <path
                              d={pathD}
                              fill="none"
                              stroke="#2563eb"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            {points.map((p, i) => (
                              <g key={i}>
                                <circle cx={p.x} cy={p.y} r="4" fill="#2563eb" />
                                <circle cx={p.x} cy={p.y} r="2" fill="#ffffff" />
                              </g>
                            ))}
                          </>
                        );
                      })()}
                    </svg>
                  </div>
                </div>

                {/* X Axis Labels */}
                <div className="grid grid-cols-[30px_1fr] gap-2 pt-2">
                  <div />
                  <div className="flex justify-between px-2 text-[10.5px] text-slate-400 font-medium">
                    {computedCompletionTrend.map((d) => (
                      <span key={d.label}>{d.label}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card B2: Top Performing Courses */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,27,61,0.04)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <h3 className="text-sm font-bold text-[#0f1b3d]">Top Performing Courses</h3>
                  <button
                    type="button"
                    onClick={() => setViewAllTopCoursesOpen(true)}
                    className="text-xs font-semibold text-[#1a5cff] hover:underline cursor-pointer"
                  >
                    View all
                  </button>
                </div>

                {/* Ranked List */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 pb-1 border-b border-slate-100">
                    <span className="w-6">#</span>
                    <span className="flex-1 px-2">Course Name</span>
                    <span className="text-right">Completion Rate</span>
                  </div>

                  {computedTopCourses.map((item, idx) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedCourseForDetails(item)}
                      className="flex items-center justify-between gap-3 text-xs hover:bg-slate-50 p-1 rounded-lg transition-colors cursor-pointer"
                    >
                      {/* Rank number badge */}
                      <span
                        className={cn(
                          "flex h-5 w-5 flex-none items-center justify-center rounded-full text-[11px] font-bold",
                          idx === 0
                            ? "bg-amber-100 text-amber-700"
                            : "bg-blue-50 text-blue-700"
                        )}
                      >
                        {idx + 1}
                      </span>

                      {/* Course name */}
                      <span className="flex-1 truncate font-semibold text-slate-800">
                        {item.name}
                      </span>

                      {/* Progress bar + percentage */}
                      <div className="flex items-center gap-2 flex-none">
                        <div className="h-2 w-20 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#1a5cff]"
                            style={{ width: `${item.completionRate}%` }}
                          />
                        </div>
                        <span className="font-semibold text-slate-800 w-7 text-right text-[11px]">
                          {item.completionRate}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Course Format Distribution + Recent Course Updates + Quick Actions */}
        <div className="flex flex-col gap-5">
          {/* Card R1: Course Format Distribution */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,27,61,0.04)]">
            <div className="flex items-center justify-between pb-4">
              <h3 className="text-sm font-bold text-[#0f1b3d]">Course Format Distribution</h3>
              <button
                type="button"
                onClick={() => setViewAllFormatsOpen(true)}
                className="text-xs font-semibold text-[#1a5cff] hover:underline cursor-pointer"
              >
                View all
              </button>
            </div>

            {/* Donut Chart & Legend */}
            <div className="flex items-center gap-4">
              {/* SVG Donut */}
              <div className="relative h-36 w-36 flex-none">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#f1f5f9" strokeWidth="14" />
                  {(() => {
                    let accumulatedPercent = 0;
                    const circumference = 2 * Math.PI * 38; // ~238.76

                    return computedFormatDistribution.formats.map((slice) => {
                      if (slice.percent <= 0) return null;
                      const strokeDasharray = `${(slice.percent / 100) * circumference} ${circumference}`;
                      const strokeDashoffset = -((accumulatedPercent / 100) * circumference);
                      accumulatedPercent += slice.percent;

                      return (
                        <circle
                          key={slice.label}
                          cx="50"
                          cy="50"
                          r="38"
                          fill="none"
                          stroke={slice.color}
                          strokeWidth="14"
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                          className="transition-all duration-500 ease-out"
                        />
                      );
                    });
                  })()}
                </svg>

                {/* Donut Center Label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xl font-bold tracking-tight text-slate-900 leading-none">
                    {computedFormatDistribution.total}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400 mt-0.5">Courses</span>
                </div>
              </div>

              {/* Donut Legend */}
              <div className="flex-1 space-y-1.5 text-xs">
                {computedFormatDistribution.formats.map((slice) => (
                  <div key={slice.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full flex-none" style={{ backgroundColor: slice.color }} />
                      <span className="text-slate-600 font-medium text-[11px]">{slice.label}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px]">
                      <span className="font-bold text-slate-800">{slice.count}</span>
                      <span className="text-slate-400">({slice.percent}%)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card R2: Recent Course Updates */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,27,61,0.04)]">
            <div className="flex items-center justify-between pb-3">
              <h3 className="text-sm font-bold text-[#0f1b3d]">Recent Course Updates</h3>
              <button
                type="button"
                onClick={() => setViewAllUpdatesOpen(true)}
                className="text-xs font-semibold text-[#1a5cff] hover:underline cursor-pointer"
              >
                View all
              </button>
            </div>

            <div className="space-y-3.5">
              {computedUpdates.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    {/* Circle icon tone */}
                    {item.iconType === "users" && (
                      <div className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                        <Users2 className="h-4 w-4" />
                      </div>
                    )}
                    {item.iconType === "book" && (
                      <div className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                        <BookOpen className="h-4 w-4" />
                      </div>
                    )}
                    {item.iconType === "shield" && (
                      <div className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                        <ShieldCheck className="h-4 w-4" />
                      </div>
                    )}
                    {item.iconType === "alert" && (
                      <div className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                        <AlertTriangle className="h-4 w-4" />
                      </div>
                    )}
                    {item.iconType === "archive" && (
                      <div className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                        <Archive className="h-4 w-4" />
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 leading-snug">{item.title}</p>
                      <p className="text-[11px] text-slate-500 leading-snug mt-0.5">{item.subtitle}</p>
                    </div>
                  </div>

                  <span className="text-[11px] text-slate-400 flex-none">{item.timeAgo}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card R3: Quick Actions (2x2 Grid) */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,27,61,0.04)]">
            <h3 className="text-sm font-bold text-[#0f1b3d] pb-3">Quick Actions</h3>

            <div className="grid grid-cols-2 gap-3">
              {/* Action 1: Add New Course */}
              <button
                type="button"
                onClick={() => setAddCourseModalOpen(true)}
                className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-[#f8fafc] p-2.5 text-left hover:border-blue-200 hover:bg-blue-50/20 transition-all cursor-pointer group"
              >
                <div className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-[#1a5cff] text-white group-hover:bg-blue-700">
                  <Plus className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11.5px] font-bold text-slate-800 group-hover:text-blue-600 leading-tight">Add New Course</p>
                  <p className="text-[10px] text-slate-400 leading-tight mt-0.5">Create a new course</p>
                </div>
              </button>

              {/* Action 2: Manage Enrollments */}
              <button
                type="button"
                onClick={() => {
                  setEnrollCourseId("");
                  setEnrollModalOpen(true);
                }}
                className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-[#f8fafc] p-2.5 text-left hover:border-emerald-200 hover:bg-emerald-50/20 transition-all cursor-pointer group"
              >
                <div className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100">
                  <Users className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11.5px] font-bold text-slate-800 group-hover:text-emerald-700 leading-tight">
                    Manage Enrollments
                  </p>
                  <p className="text-[10px] text-slate-400 leading-tight mt-0.5">View and manage learners</p>
                </div>
              </button>

              {/* Action 3: Course Categories */}
              <button
                type="button"
                onClick={() => setCategoriesModalOpen(true)}
                className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-[#f8fafc] p-2.5 text-left hover:border-purple-200 hover:bg-purple-50/20 transition-all cursor-pointer group"
              >
                <div className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-purple-50 text-purple-600 group-hover:bg-purple-100">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11.5px] font-bold text-slate-800 group-hover:text-purple-700 leading-tight">
                    Course Categories
                  </p>
                  <p className="text-[10px] text-slate-400 leading-tight mt-0.5">Organize course library</p>
                </div>
              </button>

              {/* Action 4: Course Reports */}
              <button
                type="button"
                onClick={() => setReportsModalOpen(true)}
                className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-[#f8fafc] p-2.5 text-left hover:border-blue-200 hover:bg-blue-50/20 transition-all cursor-pointer group"
              >
                <div className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-100">
                  <BarChart3 className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11.5px] font-bold text-slate-800 group-hover:text-blue-700 leading-tight">Course Reports</p>
                  <p className="text-[10px] text-slate-400 leading-tight mt-0.5">View learning analytics</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* Interactive Modal 1: Add Course Modal */}
      {/* ========================================================================= */}
      {addCourseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Plus className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Add New Course</h3>
              </div>
              <button
                type="button"
                onClick={() => setAddCourseModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const name = (form.elements.namedItem("courseName") as HTMLInputElement).value;
                const category = (form.elements.namedItem("category") as HTMLSelectElement).value as CourseCategory;
                const format = (form.elements.namedItem("format") as HTMLSelectElement).value as CourseFormat;
                const duration = (form.elements.namedItem("duration") as HTMLInputElement).value || "4h 00m";
                const instructor = (form.elements.namedItem("instructor") as HTMLInputElement).value || "Internal HR Team";

                const newCourse: CourseItem = {
                  id: `c-${Date.now()}`,
                  name,
                  category,
                  format,
                  enrolled: 0,
                  completionRate: 0,
                  status: "Active",
                  lastUpdated: "Just now",
                  iconType:
                    category === "Health & Safety"
                      ? "shield"
                      : category === "Leadership"
                      ? "leadership"
                      : category === "Compliance"
                      ? "lock"
                      : category === "IT & Security"
                      ? "cyber"
                      : category === "Technology"
                      ? "code"
                      : "document",
                  duration,
                  instructor,
                  description: "Newly created organization training course module.",
                };

                setCoursesList((prev) => [newCourse, ...prev]);
                setAddCourseModalOpen(false);
                showToast(`Created course "${name}" successfully.`, "success");
              }}
              className="space-y-4 pt-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Course Name</label>
                <input
                  required
                  name="courseName"
                  type="text"
                  placeholder="e.g. Advanced Cybersecurity Strategies"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    name="category"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none cursor-pointer"
                  >
                    <option value="Health & Safety">Health & Safety</option>
                    <option value="Leadership">Leadership</option>
                    <option value="Compliance">Compliance</option>
                    <option value="IT & Security">IT & Security</option>
                    <option value="People & Culture">People & Culture</option>
                    <option value="Customer Success">Customer Success</option>
                    <option value="Technology">Technology</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Format</label>
                  <select
                    name="format"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none cursor-pointer"
                  >
                    <option value="Video">Video</option>
                    <option value="Blended">Blended</option>
                    <option value="Live">Live</option>
                    <option value="Reading">Reading</option>
                    <option value="Quiz/Assessment">Quiz/Assessment</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Estimated Duration</label>
                  <input
                    name="duration"
                    type="text"
                    defaultValue="4h 30m"
                    placeholder="e.g. 4h 30m"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Lead Instructor</label>
                  <input
                    name="instructor"
                    type="text"
                    defaultValue="Dr. Ronald Vance"
                    placeholder="Instructor Name"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setAddCourseModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#1a5cff] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 shadow-sm cursor-pointer"
                >
                  Create Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* Interactive Modal 2: Course Details Modal */}
      {/* ========================================================================= */}
      {selectedCourseForDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{selectedCourseForDetails.name}</h3>
                  <p className="text-xs text-slate-400">
                    {selectedCourseForDetails.category} · {selectedCourseForDetails.format}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourseForDetails(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 pt-4 text-xs">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-slate-700 leading-relaxed">
                  {selectedCourseForDetails.description ??
                    "Enterprise training course delivering certified compliance and operational mastery."}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-slate-100 p-2.5">
                  <p className="text-[11px] text-slate-400">Status</p>
                  <p className="mt-0.5 font-bold text-slate-800">{selectedCourseForDetails.status}</p>
                </div>
                <div className="rounded-lg border border-slate-100 p-2.5">
                  <p className="text-[11px] text-slate-400">Enrolled</p>
                  <p className="mt-0.5 font-bold text-slate-800">{selectedCourseForDetails.enrolled}</p>
                </div>
                <div className="rounded-lg border border-slate-100 p-2.5">
                  <p className="text-[11px] text-slate-400">Completion</p>
                  <p className="mt-0.5 font-bold text-slate-800">{selectedCourseForDetails.completionRate}%</p>
                </div>
                <div className="rounded-lg border border-slate-100 p-2.5">
                  <p className="text-[11px] text-slate-400">Duration</p>
                  <p className="mt-0.5 font-bold text-slate-800">{selectedCourseForDetails.duration ?? "4h 00m"}</p>
                </div>
              </div>

              <div>
                <p className="font-semibold text-slate-800 mb-1">Instructor</p>
                <p className="text-slate-600">{selectedCourseForDetails.instructor ?? "Internal Staff"}</p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setEnrollCourseId(selectedCourseForDetails.id);
                    setSelectedCourseForDetails(null);
                    setEnrollModalOpen(true);
                  }}
                  className="rounded-lg bg-[#1a5cff] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 shadow-sm cursor-pointer"
                >
                  Manage Enrollments
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCourseForDetails(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* Interactive Modal 3: Edit Course Modal */}
      {/* ========================================================================= */}
      {editingCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Edit Course</h3>
              <button
                type="button"
                onClick={() => setEditingCourse(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const name = (form.elements.namedItem("name") as HTMLInputElement).value;
                const category = (form.elements.namedItem("category") as HTMLSelectElement).value as CourseCategory;
                const format = (form.elements.namedItem("format") as HTMLSelectElement).value as CourseFormat;
                const status = (form.elements.namedItem("status") as HTMLSelectElement).value as CourseStatus;

                setCoursesList((prev) =>
                  prev.map((c) =>
                    c.id === editingCourse.id
                      ? { ...c, name, category, format, status, lastUpdated: "Just now" }
                      : c
                  )
                );
                setEditingCourse(null);
                showToast(`Updated course "${name}" successfully.`, "success");
              }}
              className="space-y-4 pt-4 text-xs"
            >
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Course Name</label>
                <input
                  name="name"
                  type="text"
                  defaultValue={editingCourse.name}
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    name="category"
                    defaultValue={editingCourse.category}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none cursor-pointer"
                  >
                    <option value="Health & Safety">Health & Safety</option>
                    <option value="Leadership">Leadership</option>
                    <option value="Compliance">Compliance</option>
                    <option value="IT & Security">IT & Security</option>
                    <option value="People & Culture">People & Culture</option>
                    <option value="Customer Success">Customer Success</option>
                    <option value="Technology">Technology</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Format</label>
                  <select
                    name="format"
                    defaultValue={editingCourse.format}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none cursor-pointer"
                  >
                    <option value="Video">Video</option>
                    <option value="Blended">Blended</option>
                    <option value="Live">Live</option>
                    <option value="Reading">Reading</option>
                    <option value="Quiz/Assessment">Quiz/Assessment</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Status</label>
                  <select
                    name="status"
                    defaultValue={editingCourse.status}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Draft">Draft</option>
                    <option value="Review Needed">Review Needed</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingCourse(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#1a5cff] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 shadow-sm cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* Interactive Modal 4: Manage Enrollments Modal */}
      {/* ========================================================================= */}
      {enrollModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <Users className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Manage Course Enrollments</h3>
              </div>
              <button
                type="button"
                onClick={() => setEnrollModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const courseId = (form.elements.namedItem("courseSelect") as HTMLSelectElement).value;
                const count = Number((form.elements.namedItem("seatCount") as HTMLInputElement).value || 10);
                const dept = (form.elements.namedItem("deptSelect") as HTMLSelectElement).value;

                setCoursesList((prev) =>
                  prev.map((c) =>
                    c.id === courseId ? { ...c, enrolled: c.enrolled + count } : c
                  )
                );
                setEnrollModalOpen(false);
                showToast(`Enrolled ${count} employees from ${dept}.`, "success");
              }}
              className="space-y-4 pt-4 text-xs"
            >
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Select Course</label>
                <select
                  name="courseSelect"
                  defaultValue={enrollCourseId || coursesList[0]?.id}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  {coursesList.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.enrolled} enrolled)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Target Department</label>
                <select
                  name="deptSelect"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="All Departments">All Departments (Acme Corp)</option>
                  <option value="Engineering & IT">Engineering & IT</option>
                  <option value="Product & Design">Product & Design</option>
                  <option value="Sales & Business Development">Sales & Business Development</option>
                  <option value="Customer Support">Customer Support</option>
                  <option value="Human Resources">Human Resources</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Number of Seats / Learners</label>
                <input
                  name="seatCount"
                  type="number"
                  defaultValue={25}
                  min={1}
                  max={500}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEnrollModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#1a5cff] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 shadow-sm cursor-pointer"
                >
                  Confirm Enrollment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* Interactive Modal 5: Course Categories Modal */}
      {/* ========================================================================= */}
      {categoriesModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Course Categories</h3>
              <button
                type="button"
                onClick={() => setCategoriesModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 pt-4 text-xs">
              {[
                "Health & Safety",
                "Leadership",
                "Compliance",
                "IT & Security",
                "People & Culture",
                "Customer Success",
                "Technology",
              ].map((cat) => {
                const count = coursesList.filter((c) => c.category === cat).length;
                return (
                  <div
                    key={cat}
                    onClick={() => {
                      setCategoryFilter(cat);
                      setCategoriesModalOpen(false);
                      showToast(`Filtered courses by "${cat}".`, "info");
                    }}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 hover:border-blue-200 hover:bg-blue-50/20 cursor-pointer transition-all"
                  >
                    <span className="font-semibold text-slate-800">{cat}</span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10.5px] font-bold text-slate-600">
                      {count} courses
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* Interactive Modal 6: Course Reports Modal */}
      {/* ========================================================================= */}
      {reportsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                <h3 className="text-base font-bold text-slate-900">Course Reports & Analytics</h3>
              </div>
              <button
                type="button"
                onClick={() => setReportsModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 pt-4 text-xs">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-center">
                  <p className="text-[11px] text-slate-400">Total Courses</p>
                  <p className="mt-1 text-lg font-bold text-slate-800">{coursesList.length}</p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-center">
                  <p className="text-[11px] text-slate-400">Total Enrolled</p>
                  <p className="mt-1 text-lg font-bold text-slate-800">
                    {coursesList.reduce((acc, c) => acc + c.enrolled, 0)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-center">
                  <p className="text-[11px] text-slate-400">Avg Completion</p>
                  <p className="mt-1 text-lg font-bold text-slate-800">
                    {Math.round(coursesList.reduce((acc, c) => acc + c.completionRate, 0) / coursesList.length)}%
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-center">
                  <p className="text-[11px] text-slate-400">Active Formats</p>
                  <p className="mt-1 text-lg font-bold text-slate-800">5</p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 p-3">
                <p className="font-semibold text-slate-800 mb-2">Export Learning Analytics</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleExportCSV();
                      setReportsModalOpen(false);
                    }}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      showToast("Generated executive PDF summary.", "success");
                      setReportsModalOpen(false);
                    }}
                    className="flex items-center gap-1.5 rounded-lg bg-[#1a5cff] px-3 py-1.5 font-semibold text-white hover:bg-blue-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* Interactive Modal 7: View All Formats / Updates / Trend / Top Courses */}
      {/* ========================================================================= */}
      {(viewAllFormatsOpen || viewAllUpdatesOpen || viewAllTrendOpen || viewAllTopCoursesOpen) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {viewAllFormatsOpen && "Course Format Breakdown"}
                {viewAllUpdatesOpen && "Recent Course Activity"}
                {viewAllTrendOpen && "Historical Completion Trends"}
                {viewAllTopCoursesOpen && "Top Performing Courses Leaderboard"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setViewAllFormatsOpen(false);
                  setViewAllUpdatesOpen(false);
                  setViewAllTrendOpen(false);
                  setViewAllTopCoursesOpen(false);
                }}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto space-y-3 pt-4 text-xs">
              {viewAllFormatsOpen &&
                computedFormatDistribution.formats.map((f) => (
                  <div key={f.label} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: f.color }} />
                      <span className="font-semibold text-slate-800">{f.label}</span>
                    </div>
                    <span className="font-bold text-slate-700">
                      {f.count} courses ({f.percent}%)
                    </span>
                  </div>
                ))}

              {viewAllUpdatesOpen &&
                INITIAL_UPDATES.map((u) => (
                  <div key={u.id} className="p-3 rounded-lg border border-slate-100">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-slate-800">{u.title}</p>
                      <span className="text-slate-400 text-[11px]">{u.timeAgo}</span>
                    </div>
                    <p className="text-slate-500 mt-1">{u.subtitle}</p>
                  </div>
                ))}

              {viewAllTrendOpen &&
                computedCompletionTrend.map((t) => (
                  <div key={t.label} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100">
                    <span className="font-semibold text-slate-800">{t.label}</span>
                    <span className="font-bold text-blue-600">{t.value}% Completion</span>
                  </div>
                ))}

              {viewAllTopCoursesOpen &&
                coursesList.map((c, i) => (
                  <div key={c.id} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-400 w-5">#{i + 1}</span>
                      <span className="font-semibold text-slate-800">{c.name}</span>
                    </div>
                    <span className="font-bold text-blue-600">{c.completionRate}%</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
