"use client";

import { useState } from "react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Pagination } from "@/components/common/Pagination";
import { OrganizationBillingTable } from "@/components/tables/OrganizationBillingTable";
import { TOTAL_BILLED_ORGS, type OrgBillingRow } from "@/lib/data/platformBilling";

const ROWS_PER_PAGE = 6;

export function OrganizationBillingOverviewCard({ rows }: { rows: OrgBillingRow[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_BILLED_ORGS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_BILLED_ORGS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader title="Organization Billing Overview" className="mb-0" />
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Search organizations..." containerClassName="min-w-[220px] flex-1" />
          <Select options={["All Plans", "Enterprise", "Professional", "Team", "Starter", "Custom"]} className="w-40" />
          <Select options={["All Payment Statuses", "Paid", "Pending", "Failed"]} className="w-44" />
          <Select options={["All Renewal Statuses", "Auto-renew", "At risk", "Cancelled"]} className="w-44" />
        </div>
      </div>
      <OrganizationBillingTable rows={rows} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_BILLED_ORGS}
        itemLabel="organizations"
        rowsPerPage={ROWS_PER_PAGE}
        onRowsPerPageChange={() => {}}
        rowsPerPageOptions={[6, 10, 25]}
        rowsPerPagePreLabel=""
        rowsPerPagePostLabel="per page"
      />
    </Card>
  );
}
