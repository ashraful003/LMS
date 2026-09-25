"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { CourseTable } from "@/components/tables/CourseTable";
import { Pagination } from "@/components/common/Pagination";
import type { Course } from "@/lib/data/courses";

const TOTAL_COURSES = 142;
const ROWS_PER_PAGE = 8;

export function CourseDirectoryCard({ courses }: { courses: Course[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_COURSES / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_COURSES);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Course Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Add Course
            </Button>
          }
        />
        <TableToolbar
          searchPlaceholder="Search courses, categories, or keywords..."
          filters={[
            { options: ["All Categories", "Compliance", "Leadership", "Technology", "Health & Safety"] },
            { options: ["All Formats", "Video", "Blended", "Live", "Reading"] },
            { options: ["All Statuses", "Active", "Draft", "Review Needed", "Archived"] },
          ]}
        />
      </div>
      <CourseTable rows={courses} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_COURSES}
        itemLabel="courses"
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPageOptions={[8, 25, 50]}
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
