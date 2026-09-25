import { MoreHorizontal } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { ProgressBar } from "@/components/common/ProgressBar";
import { transcodingStatusTone, type TranscodingJob } from "@/lib/data/platformAdmin";

const dotColors = {
  info: "bg-blue-500 text-blue-600",
  warning: "bg-amber-500 text-amber-600",
  success: "bg-emerald-500 text-emerald-600",
} as const;

export function TranscodingQueueCard({ jobs }: { jobs: TranscodingJob[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Transcoding Queue" action={<ViewAllLink label="View All" />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Title</th>
              <th className="py-3 pr-3 font-medium">Organization</th>
              <th className="py-3 pr-3 font-medium">Progress</th>
              <th className="py-3 pr-3 font-medium">Status</th>
              <th className="py-3 pr-3 font-medium">Added</th>
              <th className="w-10 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {jobs.map((job) => {
              const tone = transcodingStatusTone[job.status];
              const [dotColor, textColor] = dotColors[tone as keyof typeof dotColors].split(" ");
              return (
                <tr key={job.id} className="hover:bg-slate-50/60">
                  <td className="py-3 pr-3 font-medium text-ink-900">{job.title}</td>
                  <td className="py-3 pr-3 text-slate-600">{job.organization}</td>
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-2">
                      <ProgressBar value={job.progress} tone="info" className="w-20" />
                      <span className="w-9 flex-none font-medium text-ink-900">{job.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3 pr-3">
                    <span className={`flex items-center gap-1.5 whitespace-nowrap ${textColor}`}>
                      <span className={`h-1.5 w-1.5 flex-none rounded-full ${dotColor}`} />
                      {job.status}
                    </span>
                  </td>
                  <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{job.added}</td>
                  <td className="py-3">
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                      aria-label={`Actions for ${job.title}`}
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
    </Card>
  );
}
