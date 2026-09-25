"use client";

import { useState } from "react";
import { Download, Users2, Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { OrgSeatAllocationTable } from "@/components/tables/OrgSeatAllocationTable";
import { Pagination } from "@/components/common/Pagination";
import type { OrgSeatAllocation } from "@/lib/data/seatManagement";

const ROWS_PER_PAGE = 10;

export function OrgSeatAllocationDirectoryCard({ organizations }: { organizations: OrgSeatAllocation[] }) {
  const [page, setPage] = useState(1);
  const total = organizations.length;
  const totalPages = Math.max(1, Math.ceil(total / ROWS_PER_PAGE));
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, total);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Organization Seat Allocation"
          className="mb-0"
          action={
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
                Export
              </Button>
              <Button variant="secondary" size="sm" icon={<Users2 className="h-4 w-4" />}>
                Bulk Update
              </Button>
              <Button size="sm" icon={<Plus className="h-4 w-4" />}>
                Allocate Seats
              </Button>
            </div>
          }
        />
        <p className="-mt-3 text-sm text-slate-500">Manage seat licenses for each organization. Search, filter or update allocations.</p>
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Search organizations..." containerClassName="min-w-[200px] flex-1" />
          <Select options={["All Plans", "Enterprise", "Business", "Professional", "Starter"]} className="w-36" />
          <Select options={["All Status", "Active", "Expiring Soon"]} className="w-36" />
          <Select options={["Sort by Name", "Utilization", "Renewal Date"]} className="w-36" />
        </div>
      </div>
      <OrgSeatAllocationTable rows={organizations} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={total}
        itemLabel="organizations"
      />
    </Card>
  );
}
