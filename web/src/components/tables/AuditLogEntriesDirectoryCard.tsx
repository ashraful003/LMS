"use client";

import { useState } from "react";
import { Download, Calendar } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { Pagination } from "@/components/common/Pagination";
import { AuditLogEntriesTable } from "@/components/tables/AuditLogEntriesTable";
import { TOTAL_AUDIT_ENTRIES, type PlatformAuditLogEntry } from "@/lib/data/platformAuditLogs";

const ROWS_PER_PAGE = 10;

export function AuditLogEntriesDirectoryCard({ entries }: { entries: PlatformAuditLogEntry[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_AUDIT_ENTRIES / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_AUDIT_ENTRIES);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Audit Log Entries"
          className="mb-0"
          action={
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
                Export
              </Button>
              <Button variant="secondary" size="sm" icon={<Calendar className="h-4 w-4" />}>
                Nov 10, 2024 – Nov 16, 2024
              </Button>
            </div>
          }
        />
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Search by user, action, IP address..." containerClassName="min-w-[220px] flex-1" />
          <Select options={["All Event Types", "Authentication", "User Management", "Tenant Settings", "Content Management", "Reporting", "Security"]} className="w-40" />
          <Select options={["All Severity", "Low", "Medium", "High"]} className="w-36" />
          <Select
            options={["All Organizations", "Acme Corp", "GlobalTech", "InnovateSoft", "CareWell Health", "BrightLearn", "NextStep Ltd.", "Apex Manufacturing"]}
            className="w-40"
          />
          <Button variant="ghost" size="sm">
            Reset
          </Button>
        </div>
      </div>
      <AuditLogEntriesTable rows={entries} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_AUDIT_ENTRIES}
        itemLabel="entries"
        rowsPerPage={ROWS_PER_PAGE}
        onRowsPerPageChange={() => {}}
        rowsPerPageOptions={[10, 25, 50]}
        rowsPerPagePreLabel=""
        rowsPerPagePostLabel="per page"
      />
    </Card>
  );
}
