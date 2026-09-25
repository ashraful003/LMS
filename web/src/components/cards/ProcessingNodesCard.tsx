import { Users2, Gauge } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import { nodeStatusTone, type ProcessingNode } from "@/lib/data/transcodingQueue";

interface ProcessingNodesCardProps {
  nodes: ProcessingNode[];
  activeWorkers: { active: number; total: number; capacity: number };
}

export function ProcessingNodesCard({ nodes, activeWorkers }: ProcessingNodesCardProps) {
  return (
    <Card>
      <CardHeader title="Processing Nodes / Workers" action={<ViewAllLink label="View All" />} />
      <div className="mb-4 grid grid-cols-2 gap-3">
        <div className="flex items-center gap-3 rounded-lg border border-slate-100 p-3">
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Users2 className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="text-lg font-bold text-ink-900">
              {activeWorkers.active} / {activeWorkers.total}
            </p>
            <p className="text-xs text-slate-500">Active Workers</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-slate-100 p-3">
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <Gauge className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="text-lg font-bold text-ink-900">{activeWorkers.capacity}%</p>
            <p className="text-xs text-slate-500">Total Capacity</p>
          </div>
        </div>
      </div>
      <ul className="space-y-3">
        {nodes.map((node) => (
          <li key={node.id} className="flex items-center gap-3">
            <div className="w-16 flex-none">
              <p className="text-sm font-medium text-ink-900">{node.name}</p>
              <p className="text-xs text-slate-400">{node.region}</p>
            </div>
            <Badge label={node.status} tone={nodeStatusTone[node.status]} />
            <ProgressBar value={node.load} tone={nodeStatusTone[node.status]} className="flex-1" />
            <span className="w-9 flex-none text-right text-xs font-medium text-ink-900">{node.load}%</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
