"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { TableToolbar } from "@/components/tables/TableToolbar";
import { TrainerTable } from "@/components/tables/TrainerTable";
import { Pagination } from "@/components/common/Pagination";
import type { Trainer } from "@/lib/data/trainers";

const TOTAL_TRAINERS = 48;
const ROWS_PER_PAGE = 5;

export function TrainerDirectoryCard({ trainers }: { trainers: Trainer[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_TRAINERS / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_TRAINERS);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Trainer Directory"
          className="mb-0"
          action={
            <Button size="sm" icon={<Plus className="h-4 w-4" />}>
              Add Trainer
            </Button>
          }
        />
        <TableToolbar
          searchPlaceholder="Search trainers by name, expertise, or course..."
          filters={[
            { options: ["All Types", "Internal", "External", "Guest"] },
            { options: ["All Statuses", "Active", "Inactive"] },
            { options: ["All Expertise", "Leadership", "Communication", "Technology", "Compliance"] },
          ]}
        />
      </div>
      <TrainerTable rows={trainers} />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        from={from}
        to={to}
        total={TOTAL_TRAINERS}
        itemLabel="trainers"
      />
    </Card>
  );
}
