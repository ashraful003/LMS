"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { CareerPathTable } from "@/components/tables/CareerPathTable";
import { Pagination } from "@/components/common/Pagination";
import type { CareerPath } from "@/lib/data/careerDevelopment";

const TOTAL_PATHS = 24;
const ROWS_PER_PAGE = 10;

export function CareerPathDirectoryCard({ paths }: { paths: CareerPath[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_PATHS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_PATHS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <CardHeader
          title="Career Path Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Create Career Path
            </Button>
          }
        />
        <p className="-mt-2 mb-2 text-sm text-slate-500">View and manage career paths, assigned employees, and progress across the organization.</p>
        <TableToolbar
          searchPlaceholder="Search by path name, department..."
          filters={[
            { options: ["All Departments", "Engineering", "Sales & Business Dev.", "Operations", "Human Resources", "Finance & Accounting"] },
            { options: ["All Statuses", "Active", "In Progress", "Planning"] },
            { options: ["All Path Types", "Leadership", "Technical", "Operations", "Sales", "Support"] },
          ]}
        />
      </div>
      <CareerPathTable rows={paths} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_PATHS}
        itemLabel="career paths"
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPagePreLabel="Show"
        rowsPerPagePostLabel="per page"
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
