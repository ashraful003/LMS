"use client";

import { useState } from "react";
import { Download, Calendar, CheckCheck } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { Pagination } from "@/components/common/Pagination";
import { NotificationsAlertsTable } from "@/components/tables/NotificationsAlertsTable";
import { TOTAL_NOTIFICATIONS, type NotificationRow } from "@/lib/data/notificationsAlerts";

const ROWS_PER_PAGE = 10;

export function NotificationsAlertsDirectoryCard({ rows }: { rows: NotificationRow[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_NOTIFICATIONS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_NOTIFICATIONS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Notifications & Alerts"
          className="mb-0"
          action={
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon={<Calendar className="h-4 w-4" />}>
                Nov 10, 2024 – Nov 16, 2024
              </Button>
              <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
                Export
              </Button>
              <Button size="sm" icon={<CheckCheck className="h-4 w-4" />}>
                Mark All Read
              </Button>
            </div>
          }
        />
        <SearchInput placeholder="Search notifications, keywords, or organization..." />
        <div className="flex flex-wrap items-center gap-3">
          <Select options={["All Types", "Security", "Subscription", "Approval", "Support", "Transcoding", "Infrastructure", "Reports", "Organization", "Data Export"]} className="w-36" />
          <Select options={["All Severities", "Critical", "High", "Medium", "Low"]} className="w-40" />
          <Select
            options={["All Organizations", "Acme Corp", "GlobalTech", "InnovateSoft", "CareWell Health", "BrightLearn", "NextStep Ltd.", "Apex Manufacturing", "EduPartners"]}
            className="w-44"
          />
          <Select options={["All Statuses", "Read", "Unread"]} className="w-36" />
          <Button variant="ghost" size="sm">
            Reset
          </Button>
        </div>
      </div>
      <NotificationsAlertsTable rows={rows} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_NOTIFICATIONS}
        itemLabel="entries"
        rowsPerPage={ROWS_PER_PAGE}
        onRowsPerPageChange={() => {}}
        rowsPerPageOptions={[10, 25, 50]}
        rowsPerPagePreLabel=""
        rowsPerPagePostLabel="per page"
      />
    </Card>
  );
}
