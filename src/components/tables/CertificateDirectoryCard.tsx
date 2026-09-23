"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { CertificateTable } from "@/components/tables/CertificateTable";
import { Pagination } from "@/components/common/Pagination";
import type { Certificate } from "@/lib/data/certificates";

const TOTAL_CERTIFICATES = 1240;
const ROWS_PER_PAGE = 10;

export function CertificateDirectoryCard({ certificates }: { certificates: Certificate[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_CERTIFICATES / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_CERTIFICATES);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Certificate Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Issue Certificate
            </Button>
          }
        />
        <TableToolbar
          searchPlaceholder="Search by employee name, course, or certificate ID..."
          filters={[
            { options: ["All Statuses", "Active", "Pending", "Expiring Soon", "Expired"] },
            { options: ["All Departments", "Technology", "Operations", "Sales & Marketing", "Human Resources", "Finance"] },
            { options: ["All Certificate Types", "Completion", "Compliance", "Professional"] },
          ]}
        />
      </div>
      <CertificateTable rows={certificates} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_CERTIFICATES}
        itemLabel="certificates"
        rowsPerPage={ROWS_PER_PAGE}
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
