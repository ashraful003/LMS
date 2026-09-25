"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { AssessmentTable } from "@/components/tables/AssessmentTable";
import { Pagination } from "@/components/common/Pagination";
import type { Assessment } from "@/lib/data/assessments";

const TOTAL_ASSESSMENTS = 128;
const ROWS_PER_PAGE = 8;

export function AssessmentDirectoryCard({ assessments }: { assessments: Assessment[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_ASSESSMENTS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_ASSESSMENTS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Assessment Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Add Assessment
            </Button>
          }
        />
        <TableToolbar
          searchPlaceholder="Search assessments by name, course, or keyword..."
          filters={[
            { options: ["All Types", "Quiz", "Assignment", "Final Exam", "Practical Test", "Survey"] },
            { options: ["All Courses", "Workplace Safety", "Leadership Essentials", "Cybersecurity Awareness"] },
            { options: ["All Statuses", "Active", "Scheduled", "Closed", "Review Needed", "Draft"] },
            { options: ["All Due Dates", "This week", "This month", "Next month"] },
          ]}
        />
      </div>
      <AssessmentTable rows={assessments} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_ASSESSMENTS}
        itemLabel="assessments"
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPageOptions={[8, 25, 50]}
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
