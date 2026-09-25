"use client";

import { useState } from "react";
import { Download, Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { UsersTable } from "@/components/tables/UsersTable";
import { Pagination } from "@/components/common/Pagination";
import { TOTAL_USERS_COUNT, type PlatformUser } from "@/lib/data/userOverview";

const ROWS_PER_PAGE = 8;

export function UsersDirectoryCard({ users }: { users: PlatformUser[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_USERS_COUNT / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_USERS_COUNT);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Users"
          className="mb-0"
          action={
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
                Export
              </Button>
              <Button size="sm" icon={<Plus className="h-4 w-4" />}>
                Invite User
              </Button>
            </div>
          }
        />
        <p className="-mt-3 text-sm text-slate-500">Search, filter, and manage users across all organizations.</p>
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Search users by name or email..." containerClassName="min-w-[220px] flex-1" />
          <Select options={["All Roles", "Org Admin", "Learner", "Instructor", "Manager"]} className="w-36" />
          <Select options={["All Organizations", "Acme Corp", "GlobalTech", "InnovateSoft", "BrightLearn", "NextStep Ltd.", "CareWell Health", "Apex Manufacturing"]} className="w-40" />
          <Select options={["All Status", "Active", "Inactive", "Suspended"]} className="w-36" />
          <Select options={["Sort by Last Active", "Name (A-Z)", "Joined Date"]} className="w-44" />
        </div>
      </div>
      <UsersTable rows={users} />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} from={from} to={to} total={TOTAL_USERS_COUNT} itemLabel="users" />
    </Card>
  );
}
