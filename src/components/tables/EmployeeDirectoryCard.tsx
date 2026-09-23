"use client";

import { useMemo, useState } from "react";
import { Download, Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { EmployeeTable } from "@/components/tables/EmployeeTable";
import { Pagination } from "@/components/common/Pagination";
import type { Employee } from "@/lib/data/employees";

const TOTAL_EMPLOYEES = 860;
const ROWS_PER_PAGE = 10;

export function EmployeeDirectoryCard({ employees }: { employees: Employee[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_EMPLOYEES / ROWS_PER_PAGE);

  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_EMPLOYEES);

  // Demo data only has one page's worth of rows; real data would be paginated server-side.
  const rows = useMemo(() => employees, [employees]);

  return (
    <Card className="flex flex-col" noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Employee Directory"
          className="mb-0"
          action={
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
                Export
              </Button>
              <Button size="sm" icon={<Plus className="h-4 w-4" />}>
                Add Employee
              </Button>
            </div>
          }
        />
        <TableToolbar
          searchPlaceholder="Search by name, email, or employee ID..."
          filters={[
            { options: ["All Departments", "Engineering", "Sales & Marketing", "Human Resources", "Finance"] },
            { options: ["All Roles", "Employee", "Manager"] },
            { options: ["All Statuses", "Active", "Invited", "Inactive"] },
          ]}
        />
      </div>
      <EmployeeTable rows={rows} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_EMPLOYEES}
        itemLabel="employees"
        rowsPerPage={ROWS_PER_PAGE}
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
