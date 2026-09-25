"use client";

import { useState } from "react";
import {
  Maximize2,
  Search,
  Bell,
  Settings,
  Mountain,
  LayoutDashboard,
  BookOpen,
  Award,
  BarChart3,
  Users2,
  FileBarChart,
} from "lucide-react";
import { Card } from "@/components/common/Card";
import { cn } from "@/lib/utils";
import { livePreviewTabs } from "@/lib/data/tenantBranding";

const sidebarItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "My Learning", icon: BookOpen },
  { label: "Courses", icon: BookOpen },
  { label: "Certifications", icon: Award },
  { label: "Progress", icon: BarChart3 },
  { label: "My Team", icon: Users2 },
  { label: "Reports", icon: FileBarChart },
];

const miniStats = [
  { value: "12", label: "Courses Enrolled" },
  { value: "6", label: "Certificates" },
  { value: "28", label: "Learning Hours" },
  { value: "3", label: "In Progress" },
];

export function LivePreviewCard() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">Live Preview</h3>
        <button type="button" className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700">
          View Full Preview
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-1.5">
        {livePreviewTabs.map((tab, idx) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(idx)}
            className={cn(
              "rounded-lg py-2 text-xs font-medium transition-colors",
              activeTab === idx ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-500 hover:text-ink-900",
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 flex items-center gap-1 text-xs font-bold text-ink-900">
            <Mountain className="h-3.5 w-3.5 text-brand-600" />
            acme
          </span>
          <span className="ml-auto flex items-center gap-2 text-slate-400">
            <Search className="h-3.5 w-3.5" />
            <Bell className="h-3.5 w-3.5" />
            <Settings className="h-3.5 w-3.5" />
          </span>
        </div>
        <div className="flex">
          <div className="hidden w-24 flex-none flex-col gap-1 border-r border-slate-100 bg-white p-2 sm:flex">
            {sidebarItems.map((item) => (
              <span key={item.label} className="flex items-center gap-1.5 rounded px-1.5 py-1 text-[10px] text-slate-500">
                <item.icon className="h-3 w-3 flex-none" />
                <span className="truncate">{item.label}</span>
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1 bg-white p-3">
            <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-brand-600 to-brand-800 p-3 text-white">
              <p className="text-sm font-bold leading-tight">Welcome back, Sarah!</p>
              <p className="mt-0.5 text-[11px] text-brand-100">Continue your learning journey</p>
              <span className="mt-2 inline-block rounded-md bg-white px-2 py-1 text-[10px] font-semibold text-brand-700">Continue Learning</span>
              <Mountain className="absolute -bottom-3 -right-2 h-16 w-16 text-white/20" />
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-1.5">
              {miniStats.map((stat) => (
                <div key={stat.label} className="rounded-lg border border-slate-100 p-1.5 text-center">
                  <p className="text-sm font-bold text-ink-900">{stat.value}</p>
                  <p className="text-[9px] leading-tight text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <p className="text-xs font-semibold text-ink-900">Recommended for You</p>
              <span className="text-[10px] font-medium text-brand-600">View all</span>
            </div>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              <div className="h-10 rounded-lg bg-gradient-to-br from-blue-200 to-brand-300" />
              <div className="h-10 rounded-lg bg-gradient-to-br from-violet-200 to-brand-300" />
              <div className="h-10 rounded-lg bg-gradient-to-br from-emerald-200 to-brand-300" />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
