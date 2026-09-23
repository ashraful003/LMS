"use client";

import { useState } from "react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { ApprovalTable } from "@/components/tables/ApprovalTable";
import { Pagination } from "@/components/common/Pagination";
import type { ApprovalRequest } from "@/lib/data/approvals";

const TOTAL_REQUESTS = 24;
const ROWS_PER_PAGE = 8;

export function ApprovalDirectoryCard({ requests }: { requests: ApprovalRequest[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_REQUESTS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_REQUESTS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <CardHeader title="Approval Request Directory" className="mb-0" />
        <p className="-mt-2 mb-2 text-sm text-slate-500">View, filter, and manage all learning and training related approval requests.</p>
        <div className="flex flex-wrap items-center gap-3">
          <Select options={["All Request Types", "Course Enrollment", "External Training Budget", "Trainer Onboarding", "Learning Plan Assignment", "Certificate Issuance"]} className="w-44" />
          <Select options={["All Departments", "Marketing", "IT & Product", "HR", "Operations", "Product", "Finance"]} className="w-40" />
          <Select options={["All Statuses", "Pending", "Approved", "Under Review", "Rejected"]} className="w-36" />
          <Select options={["Jan 2025 – Present", "Last 30 days", "Last 90 days"]} className="w-40" />
          <SearchInput placeholder="Search requests..." containerClassName="min-w-[180px] flex-1" />
        </div>
      </div>
      <ApprovalTable rows={requests} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_REQUESTS}
        itemLabel="requests"
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPagePreLabel=""
        rowsPerPagePostLabel="per page"
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
