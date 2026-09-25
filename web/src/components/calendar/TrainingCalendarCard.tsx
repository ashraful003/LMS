"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Select } from "@/components/common/Select";
import { cn } from "@/lib/utils";
import { CalendarMonthGrid } from "@/components/calendar/CalendarMonthGrid";
import type { CalendarEvent } from "@/lib/data/calendar";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const VIEWS = ["Month", "Week", "Agenda"] as const;

export function TrainingCalendarCard({ year, month, events }: { year: number; month: number; events: CalendarEvent[] }) {
  const [cursor, setCursor] = useState({ year, month });
  const [view, setView] = useState<(typeof VIEWS)[number]>("Month");

  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardHeader title="Training Calendar" className="mb-0" />
          <div className="flex rounded-lg border border-slate-200 p-0.5">
            {VIEWS.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  view === v ? "bg-brand-600 text-white" : "text-slate-500 hover:text-ink-900",
                )}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
        <p className="-mt-2 mb-2 text-sm text-slate-500">View and manage all learning events, sessions, and deadlines across the organization.</p>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" size="sm" onClick={() => setCursor({ year, month })}>
            Today
          </Button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() =>
                setCursor((c) => (c.month === 0 ? { year: c.year - 1, month: 11 } : { year: c.year, month: c.month - 1 }))
              }
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
              aria-label="Previous month"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setCursor((c) => (c.month === 11 ? { year: c.year + 1, month: 0 } : { year: c.year, month: c.month + 1 }))
              }
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
              aria-label="Next month"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <span className="text-sm font-semibold text-ink-900">
            {MONTH_NAMES[cursor.month]} {cursor.year}
          </span>
          <div className="ml-auto flex flex-wrap gap-3">
            <Select options={["All Departments", "Engineering", "Marketing", "IT", "HR Team"]} className="w-40" />
            <Select options={["All Event Types", "Leadership", "Webinar", "Compliance", "Workshop", "Assessment", "Town Hall"]} className="w-40" />
            <Select options={["All Trainers", "Sarah Ahmed", "Michael Chen", "Priya Sharma"]} className="w-36" />
            <Select options={["All Formats", "Virtual", "In-Person"]} className="w-32" />
          </div>
        </div>
      </div>

      {cursor.year === year && cursor.month === month ? (
        <CalendarMonthGrid year={cursor.year} month={cursor.month} events={events} />
      ) : (
        <CalendarMonthGrid year={cursor.year} month={cursor.month} events={[]} />
      )}
    </Card>
  );
}
