"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { RoleTable } from "@/components/tables/RoleTable";
import { Pagination } from "@/components/common/Pagination";
import type { Role } from "@/lib/data/roles";

const TOTAL_ROLES = 12;
const ROWS_PER_PAGE = 8;

export function RoleDirectoryCard({ roles }: { roles: Role[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_ROLES / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_ROLES);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-1 p-5 pb-4">
        <CardHeader
          title="Role Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Create Role
            </Button>
          }
        />
        <p className="-mt-2 mb-2 text-sm text-slate-500">View and manage organization roles, permissions, and access scope.</p>
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Search roles..." containerClassName="min-w-[180px] flex-1" />
          <Select options={["All Scopes", "Organization", "Department"]} className="w-36" />
          <Select options={["All Statuses", "Active", "Inactive"]} className="w-36" />
        </div>
      </div>
      <RoleTable rows={roles} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_ROLES}
        itemLabel="roles"
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPagePreLabel=""
        rowsPerPagePostLabel="per page"
        onRowsPerPageChange={() => undefined}
      />
    </Card>
  );
}
