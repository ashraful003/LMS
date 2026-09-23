"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { SessionTable } from "@/components/tables/SessionTable";
import { Pagination } from "@/components/common/Pagination";
import type { Session } from "@/lib/data/sessions";

const TOTAL_SESSIONS = 142;
const ROWS_PER_PAGE = 8;

export function SessionDirectoryCard({ sessions }: { sessions: Session[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_SESSIONS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_SESSIONS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Sessions Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Add Session
            </Button>
          }
        />
        <TableToolbar
          searchPlaceholder="Search sessions by title, course, trainer, or keyword..."
          filters={[
            { options: ["All Session Types", "Compliance", "Leadership", "Technical", "Culture"] },
            { options: ["All Trainers", "Dr. Arif Hossain", "Sarah Khan", "Nusrat Jahan", "Robert Chen", "Tariq Ahmed"] },
            { options: ["All Formats", "Virtual", "In-person"] },
            { options: ["All Statuses", "Completed", "Upcoming", "Scheduled", "Pending"] },
            { options: ["All Dates", "This week", "This month", "Next month"] },
          ]}
        />
      </div>
      <SessionTable rows={sessions} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_SESSIONS}
        itemLabel="sessions"
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPageOptions={[8, 25, 50]}
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
