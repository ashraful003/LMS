"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { DepartmentTable } from "@/components/tables/DepartmentTable";
import { Pagination } from "@/components/common/Pagination";
import type { Department } from "@/lib/data/departments";

const TOTAL_DEPARTMENTS = 12;
const ROWS_PER_PAGE = 8;

export function DepartmentDirectoryCard({ departments }: { departments: Department[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_DEPARTMENTS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_DEPARTMENTS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Department Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Add Department
            </Button>
          }
        />
        <TableToolbar
          searchPlaceholder="Search departments, heads, or keywords..."
          filters={[
            { options: ["All Statuses", "Compliant", "At Risk"] },
            { options: ["All Departments", "Engineering", "Sales & Marketing", "Finance", "Product"] },
          ]}
        />
      </div>
      <DepartmentTable rows={departments} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_DEPARTMENTS}
        itemLabel="departments"
      />
    </Card>
  );
}
