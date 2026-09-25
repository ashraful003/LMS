"use client";

import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import { mediaTypeIcon, jobStatusTone, jobPriorityTone, type TranscodingJob } from "@/lib/data/transcodingQueue";

export function TranscodingJobsTable({ rows }: { rows: TranscodingJob[] }) {
  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[1200px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="py-3 pr-3 font-medium">File Name</th>
            <th className="py-3 pr-3 font-medium">Organization</th>
            <th className="py-3 pr-3 font-medium">Media Type</th>
            <th className="py-3 pr-3 font-medium">Resolution</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="py-3 pr-3 font-medium">Progress</th>
            <th className="py-3 pr-3 font-medium">Queue Time</th>
            <th className="py-3 pr-3 font-medium">Started</th>
            <th className="py-3 pr-3 font-medium">Est. Completion</th>
            <th className="py-3 pr-3 font-medium">Priority</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((job) => {
            const Icon = mediaTypeIcon[job.mediaType];
            return (
              <tr key={job.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-2 font-medium text-ink-900">
                    <Icon className="h-3.5 w-3.5 flex-none text-slate-400" />
                    {job.fileName}
                  </span>
                </td>
                <td className="py-3 pr-3 text-slate-600">{job.organization}</td>
                <td className="py-3 pr-3 text-slate-600">{job.mediaType}</td>
                <td className="py-3 pr-3 text-slate-600">{job.resolution}</td>
                <td className="py-3 pr-3">
                  <Badge label={job.status} tone={jobStatusTone[job.status]} />
                </td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2">
                    <ProgressBar value={job.progress} tone={jobStatusTone[job.status]} className="w-20" />
                    <span className="flex-none text-xs font-medium text-ink-900">{job.progress}%</span>
                  </div>
                </td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{job.queueTime}</td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{job.started}</td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{job.estCompletion}</td>
                <td className="py-3 pr-3">
                  <Badge label={job.priority} tone={jobPriorityTone[job.priority]} withDot={false} />
                </td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${job.fileName}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
