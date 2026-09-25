"use client";

import { useState } from "react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { BudgetRequestTable } from "@/components/tables/BudgetRequestTable";
import { Pagination } from "@/components/common/Pagination";
import type { BudgetRequest } from "@/lib/data/budget";

const TOTAL_REQUESTS = 24;
const ROWS_PER_PAGE = 6;

export function BudgetRequestDirectoryCard({ requests }: { requests: BudgetRequest[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_REQUESTS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_REQUESTS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <CardHeader title="Budget Request Directory" className="mb-0" />
        <p className="-mt-2 mb-2 text-sm text-slate-500">View, filter, and manage all training and development budget requests.</p>
        <div className="flex flex-wrap items-center gap-3">
          <Select options={["All Categories", "Course Fees", "Certifications", "Travel & Lodging", "Tools & Software", "Trainer Fees", "Events & Workshops"]} className="w-40" />
          <Select options={["All Departments", "Technology", "Operations", "Sales & Marketing", "Human Resources", "Finance"]} className="w-40" />
          <Select options={["All Statuses", "Approved", "Pending", "Under Review", "Rejected"]} className="w-36" />
          <SearchInput placeholder="Search requests..." containerClassName="min-w-[180px] flex-1" />
        </div>
      </div>
      <BudgetRequestTable rows={requests} />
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
