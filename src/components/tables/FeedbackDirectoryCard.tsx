"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { FeedbackTable } from "@/components/tables/FeedbackTable";
import { Pagination } from "@/components/common/Pagination";
import type { FeedbackSurvey } from "@/lib/data/feedback";

const ROWS_PER_PAGE = 8;

export function FeedbackDirectoryCard({ surveys }: { surveys: FeedbackSurvey[] }) {
  const [page, setPage] = useState(1);
  const total = surveys.length;
  const totalPages = Math.max(1, Math.ceil(total / ROWS_PER_PAGE));
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, total);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <CardHeader
          title="Survey & Feedback Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Create Survey
            </Button>
          }
        />
        <p className="-mt-2 mb-2 text-sm text-slate-500">View and manage all surveys and feedback initiatives across the organization.</p>
        <TableToolbar
          searchPlaceholder="Search survey name..."
          filters={[
            { options: ["All Audiences", "All Employees", "Managers"] },
            { options: ["All Types", "Training Feedback", "Trainer Review", "Course Feedback", "Program Evaluation", "Pulse Survey"] },
            { options: ["All Statuses", "Active", "Closing Soon", "Draft", "Completed"] },
          ]}
        />
      </div>
      <FeedbackTable rows={surveys} />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} from={from} to={to} total={total} itemLabel="surveys" />
    </Card>
  );
}
