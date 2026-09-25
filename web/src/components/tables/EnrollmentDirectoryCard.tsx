"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { EnrollmentTable } from "@/components/tables/EnrollmentTable";
import { Pagination } from "@/components/common/Pagination";
import type { Enrollment } from "@/lib/data/enrollments";

const TOTAL_ENROLLMENTS = 1284;
const ROWS_PER_PAGE = 10;

export function EnrollmentDirectoryCard({ enrollments }: { enrollments: Enrollment[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_ENROLLMENTS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_ENROLLMENTS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <CardHeader
          title="Enrollment Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Enroll Learner
            </Button>
          }
        />
        <p className="-mt-2 mb-2 text-sm text-slate-500">View and manage all course enrollments, assignments, and learner progress.</p>
        <TableToolbar
          searchPlaceholder="Search by name, course, or department..."
          filters={[
            { options: ["All Departments", "Operations", "Marketing", "IT", "Finance", "Human Resources"] },
            { options: ["All Statuses", "In Progress", "Completed", "Active", "Pending Approval", "Waitlisted", "Dropped"] },
            { options: ["All Assignment Sources", "Self Enrollment", "Manager Assignment", "Learning Plan", "HR Assignment", "Compliance Requirement"] },
          ]}
        />
      </div>
      <EnrollmentTable rows={enrollments} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_ENROLLMENTS}
        itemLabel="enrollments"
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPagePreLabel="Show"
        rowsPerPagePostLabel="per page"
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
