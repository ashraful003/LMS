"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { SearchInput } from "@/components/common/SearchInput";
import { Tabs } from "@/components/common/Tabs";
import { ProgramsTable } from "@/components/tables/ProgramsTable";
import { Pagination } from "@/components/common/Pagination";
import { programTabs, type TrainingProgram } from "@/lib/data/programs";

const TOTAL_PROGRAMS = 12;
const ROWS_PER_PAGE = 6;

export function ProgramsDirectoryCard({ programs }: { programs: TrainingProgram[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_PROGRAMS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_PROGRAMS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 pb-0 sm:flex-row sm:items-center sm:justify-between">
        <Tabs tabs={programTabs} />
        <div className="flex gap-3 pb-4 sm:pb-0">
          <SearchInput placeholder="Search programs..." containerClassName="w-56" />
          <Button variant="secondary" size="sm" icon={<SlidersHorizontal className="h-4 w-4" />}>
            Filter
          </Button>
        </div>
      </div>
      <ProgramsTable rows={programs} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_PROGRAMS}
        itemLabel="programs"
      />
    </Card>
  );
}
