"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { LearningPlanTable } from "@/components/tables/LearningPlanTable";
import { Pagination } from "@/components/common/Pagination";
import type { LearningPlan } from "@/lib/data/learningPlans";

const TOTAL_PLANS = 28;
const ROWS_PER_PAGE = 10;

export function LearningPlanDirectoryCard({ plans }: { plans: LearningPlan[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_PLANS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_PLANS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Learning Plan Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Add Learning Plan
            </Button>
          }
        />
        <TableToolbar
          searchPlaceholder="Search learning plans, departments, or keywords..."
          filters={[
            { options: ["All Departments", "Engineering", "Sales & Marketing", "Product", "Customer Success"] },
            { options: ["All Statuses", "Active", "Due Soon", "Overdue"] },
            { options: ["All Due Dates", "This month", "Next month", "Overdue"] },
          ]}
        />
      </div>
      <LearningPlanTable rows={plans} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_PLANS}
        itemLabel="learning plans"
        rowsPerPage={ROWS_PER_PAGE}
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
