"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { AnnouncementTable } from "@/components/tables/AnnouncementTable";
import { Pagination } from "@/components/common/Pagination";
import type { Announcement } from "@/lib/data/announcements";

const TOTAL_ANNOUNCEMENTS = 84;
const ROWS_PER_PAGE = 6;

export function AnnouncementDirectoryCard({ announcements }: { announcements: Announcement[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_ANNOUNCEMENTS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_ANNOUNCEMENTS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Announcement Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Create Announcement
            </Button>
          }
        />
        <TableToolbar
          searchPlaceholder="Search announcements..."
          filters={[
            { options: ["All Audiences", "All Employees", "Managers", "Targeted (Compliance)"] },
            { options: ["All Statuses", "Published", "Scheduled", "Expired"] },
            { options: ["All Channels", "Email", "Email + In-App", "In-App"] },
            { options: ["All Dates", "This week", "This month", "Next month"] },
          ]}
        />
      </div>
      <AnnouncementTable rows={announcements} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_ANNOUNCEMENTS}
        itemLabel="announcements"
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPageOptions={[6, 25, 50]}
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
