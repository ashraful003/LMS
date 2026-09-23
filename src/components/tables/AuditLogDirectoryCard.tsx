"use client";

import { useState } from "react";
import { Calendar, Download, FileDown, CalendarClock } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { AuditLogTable } from "@/components/tables/AuditLogTable";
import { Pagination } from "@/components/common/Pagination";
import type { AuditLogEntry } from "@/lib/data/audit";

const TOTAL_EVENTS = 12480;
const ROWS_PER_PAGE = 8;

export function AuditLogDirectoryCard({ logs }: { logs: AuditLogEntry[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_EVENTS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_EVENTS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <CardHeader
          title="Audit Log Directory"
          className="mb-0"
          action={
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
                Export CSV
              </Button>
              <Button variant="secondary" size="sm" icon={<FileDown className="h-4 w-4" />}>
                Export PDF
              </Button>
              <Button size="sm" icon={<CalendarClock className="h-4 w-4" />}>
                Schedule Export
              </Button>
            </div>
          }
        />
        <p className="-mt-2 mb-2 text-sm text-slate-500">Search and filter audit logs across all modules and activities.</p>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              readOnly
              value="Oct 1, 2025 – Oct 31, 2025"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-600 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <Select options={["All Departments", "Marketing", "Sales", "Content", "Finance", "IT", "HR", "Learning"]} className="w-40" />
          <Select options={["All Event Types", "Policy Updated", "Course Approved", "Learner Imported", "Certificate Issued", "Role Changed", "Login Failed"]} className="w-40" />
          <Select options={["All User Roles", "HR-L&D Manager", "Department Manager", "Trainer", "Reviewer", "Finance Approver"]} className="w-40" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Search audit logs..." containerClassName="min-w-[180px] flex-1" />
          <Select options={["All Severities", "Low", "Medium", "High"]} className="w-40" />
          <Select options={["All Statuses", "Success", "Failed"]} className="w-40" />
        </div>
      </div>
      <AuditLogTable rows={logs} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_EVENTS}
        itemLabel="events"
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPagePreLabel=""
        rowsPerPagePostLabel="per page"
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
