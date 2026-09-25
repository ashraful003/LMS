import { Card } from "@/components/common/Card";
import { Select } from "@/components/common/Select";

interface NotificationActivityTrendCardProps {
  labels: string[];
  totals: number[];
  critical: number[];
  highlightIndex: number;
  labelStride?: number;
}

export function NotificationActivityTrendCard({ labels, totals, critical, highlightIndex, labelStride = 2 }: NotificationActivityTrendCardProps) {
  const width = 560;
  const height = 200;
  const padding = 28;
  const max = Math.max(...totals) * 1.15;

  function toPoints(values: number[]) {
    return values.map((v, i) => {
      const x = padding + (i / (values.length - 1)) * (width - padding * 2);
      const y = height - padding - (v / max) * (height - padding * 2);
      return { x, y, v };
    });
  }

  const totalPoints = toPoints(totals);
  const criticalPoints = toPoints(critical);
  const totalPath = totalPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const criticalPath = criticalPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const gridValues = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * max));
  const highlight = totalPoints[highlightIndex];

  return (
    <Card>
      <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">Notification Activity Trend</h3>
        <Select options={["Last 14 days", "Last 7 days", "Last 30 days"]} className="w-36" />
      </div>
      <div className="mb-3 flex items-center gap-5 text-xs">
        <span className="flex items-center gap-1.5 text-slate-500">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          Total Notifications
        </span>
        <span className="flex items-center gap-1.5 text-slate-500">
          <span className="h-2 w-2 rounded-full bg-rose-500" />
          Critical Alerts
        </span>
      </div>
      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height + 20}`} className="w-full min-w-[420px]" preserveAspectRatio="xMidYMid meet">
          {gridValues.map((g) => {
            const y = height - padding - (g / max) * (height - padding * 2);
            return (
              <g key={g}>
                <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#f1f5f9" strokeWidth={1} />
                <text x={0} y={y + 4} fontSize={11} fill="#94a3b8">
                  {g}
                </text>
              </g>
            );
          })}
          <path d={totalPath} fill="none" stroke="#3b82f6" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          <path d={criticalPath} fill="none" stroke="#ef4444" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          {totalPoints.map((p, i) => (
            <circle key={`t-${i}`} cx={p.x} cy={p.y} r={i === highlightIndex ? 4.5 : 2.5} fill="#3b82f6" stroke="white" strokeWidth={1.5} />
          ))}
          {criticalPoints.map((p, i) => (
            <circle key={`c-${i}`} cx={p.x} cy={p.y} r={i === highlightIndex ? 4 : 2} fill="#ef4444" stroke="white" strokeWidth={1.5} />
          ))}
          {labels.map(
            (label, i) =>
              (i % labelStride === 0 || i === labels.length - 1) && (
                <text key={label} x={totalPoints[i].x} y={height + 14} fontSize={11} fill="#94a3b8" textAnchor="middle">
                  {label}
                </text>
              ),
          )}
        </svg>
        <div
          className="pointer-events-none absolute rounded-lg border border-slate-100 bg-white px-3 py-2 text-xs shadow-popover"
          style={{ left: `${(highlight.x / width) * 100}%`, top: `${(highlight.y / (height + 20)) * 100}%`, transform: "translate(-50%, -125%)" }}
        >
          <p className="font-medium text-ink-900">{labels[highlightIndex]}, 2024</p>
          <p className="flex items-center gap-1.5 text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            Notifications <span className="font-semibold text-ink-900">{totals[highlightIndex]}</span>
          </p>
          <p className="flex items-center gap-1.5 text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Critical <span className="font-semibold text-ink-900">{critical[highlightIndex]}</span>
          </p>
        </div>
      </div>
    </Card>
  );
}
