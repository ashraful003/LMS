"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { VendorTable } from "@/components/tables/VendorTable";
import { Pagination } from "@/components/common/Pagination";
import type { Vendor } from "@/lib/data/vendors";

const TOTAL_VENDORS = 28;
const ROWS_PER_PAGE = 10;

export function VendorDirectoryCard({ vendors }: { vendors: Vendor[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_VENDORS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_VENDORS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <CardHeader
          title="Vendor Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Add Vendor
            </Button>
          }
        />
        <p className="-mt-2 mb-2 text-sm text-slate-500">Search, filter, and manage all training vendors and partner organizations.</p>
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Search vendors..." containerClassName="min-w-[180px] flex-1" />
          <Select options={["All Categories", "Online Platform", "Training Provider", "Certification", "LMS & Content"]} className="w-40" />
          <Select options={["All Statuses", "Active", "Renewal Due"]} className="w-36" />
          <Select options={["All Specializations", "Leadership & Business", "Technology & Data", "Cloud & IT Infrastructure", "Productivity & IT"]} className="w-44" />
          <Select options={["Contract Period", "Ending in 30 days", "Ending in 90 days", "Ending this year"]} className="w-40" />
        </div>
      </div>
      <VendorTable rows={vendors} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_VENDORS}
        itemLabel="vendors"
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPagePreLabel=""
        rowsPerPagePostLabel="per page"
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
