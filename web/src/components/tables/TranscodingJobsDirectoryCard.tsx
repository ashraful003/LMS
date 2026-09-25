"use client";

import { useState } from "react";
import { Download, RefreshCw, Upload } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { TranscodingJobsTable } from "@/components/tables/TranscodingJobsTable";
import { Pagination } from "@/components/common/Pagination";
import { TOTAL_JOBS_COUNT, type TranscodingJob } from "@/lib/data/transcodingQueue";

const ROWS_PER_PAGE = 10;

export function TranscodingJobsDirectoryCard({ jobs }: { jobs: TranscodingJob[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(TOTAL_JOBS_COUNT / ROWS_PER_PAGE);
  const from = (page - 1) * ROWS_PER_PAGE + 1;
  const to = Math.min(page * ROWS_PER_PAGE, TOTAL_JOBS_COUNT);

  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <CardHeader
          title="Transcoding Jobs"
          className="mb-0"
          action={
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
                Export
              </Button>
              <Button variant="secondary" size="sm" icon={<RefreshCw className="h-4 w-4" />}>
                Retry Failed
              </Button>
              <Button size="sm" icon={<Upload className="h-4 w-4" />}>
                Upload Media
              </Button>
            </div>
          }
        />
        <p className="-mt-3 text-sm text-slate-500">View and manage media processing jobs across all organizations.</p>
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Search by file name, organization, or ID..." containerClassName="min-w-[220px] flex-1" />
          <Select options={["All Statuses", "Processing", "Queued", "Completed", "Failed", "Paused"]} className="w-36" />
          <Select options={["All Media Types", "Video", "Audio", "Document"]} className="w-40" />
          <Select options={["All Organizations", "Acme Corp", "GlobalTech", "InnovateSoft", "BrightLearn", "NextStep Ltd.", "CareWell Health", "Apex Manufacturing"]} className="w-44" />
        </div>
      </div>
      <TranscodingJobsTable rows={jobs} />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} from={from} to={to} total={TOTAL_JOBS_COUNT} itemLabel="jobs" />
    </Card>
  );
}
