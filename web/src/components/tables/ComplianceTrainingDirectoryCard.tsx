"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { ComplianceTrainingTable } from "@/components/tables/ComplianceTrainingTable";
import { Pagination } from "@/components/common/Pagination";
import type { ComplianceTraining } from "@/lib/data/compliance";

const TOTAL_TRAININGS = 36;
const ROWS_PER_PAGE = 8;

export function ComplianceTrainingDirectoryCard({ trainings }: { trainings: ComplianceTraining[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_TRAININGS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_TRAININGS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <CardHeader
          title="Mandatory Training Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Assign Training
            </Button>
          }
        />
        <p className="-mt-2 mb-2 text-sm text-slate-500">View and manage all organization-wide mandatory trainings.</p>
        <TableToolbar
          searchPlaceholder="Search training name..."
          filters={[
            { options: ["All Departments", "All Employees", "Site & Facilities", "IT, Engineering"] },
            { options: ["All Statuses", "On Track", "At Risk", "Overdue"] },
            { options: ["All Training Types", "Safety", "Security", "Culture", "Compliance"] },
          ]}
        />
      </div>
      <ComplianceTrainingTable rows={trainings} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_TRAININGS}
        itemLabel="trainings"
      />
    </Card>
  );
}
