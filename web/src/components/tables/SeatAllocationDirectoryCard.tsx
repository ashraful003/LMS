"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { SeatAllocationTable } from "@/components/tables/SeatAllocationTable";
import { Pagination } from "@/components/common/Pagination";
import type { DepartmentSeatAllocation } from "@/lib/data/seats";

const TOTAL_DEPARTMENTS = 8;
const ROWS_PER_PAGE = 10;

export function SeatAllocationDirectoryCard({ rows }: { rows: DepartmentSeatAllocation[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(TOTAL_DEPARTMENTS / ROWS_PER_PAGE));
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_DEPARTMENTS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <CardHeader
          title="Seat Allocation Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Assign Seats
            </Button>
          }
        />
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Search departments..." containerClassName="min-w-[180px] flex-1" />
          <Select options={["All Departments", "Engineering", "Sales", "HR", "Finance", "Operations", "Customer Success", "Product", "Marketing"]} className="w-40" />
          <Select options={["All Plan Types", "Enterprise", "Business", "Starter"]} className="w-36" />
          <Select options={["All Statuses", "Active"]} className="w-32" />
        </div>
      </div>
      <SeatAllocationTable rows={rows} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_DEPARTMENTS}
        itemLabel="departments"
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPagePreLabel="Rows per page"
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
