import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { BackgroundJob } from "@/lib/data/platformAdmin";

export function BackgroundJobsCard({ jobs }: { jobs: BackgroundJob[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Background Jobs" action={<ViewAllLink label="View All" />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Job Type</th>
              <th className="py-3 pr-3 font-medium">Status</th>
              <th className="py-3 pr-3 font-medium">Queue</th>
              <th className="py-3 font-medium">Last Run</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {jobs.map((job) => {
              const Icon = job.icon;
              return (
                <tr key={job.id} className="hover:bg-slate-50/60">
                  <td className="py-3 pr-3">
                    <span className="flex items-center gap-2 font-medium text-ink-900">
                      <Icon className="h-3.5 w-3.5 flex-none text-slate-400" />
                      {job.jobType}
                    </span>
                  </td>
                  <td className="py-3 pr-3">
                    <span className="flex items-center gap-1.5 text-emerald-600">
                      <span className="h-1.5 w-1.5 flex-none rounded-full bg-emerald-500" />
                      {job.status}
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-slate-600">{job.queue}</td>
                  <td className="py-3 whitespace-nowrap text-slate-500">{job.lastRun}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
