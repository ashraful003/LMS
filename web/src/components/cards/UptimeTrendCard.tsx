import { Card } from "@/components/common/Card";
import { Select } from "@/components/common/Select";

interface UptimeTrendCardProps {
  labels: string[];
  values: number[];
  lastDate: string;
  /** Only renders an x-axis label every Nth point, e.g. for a 31-day chart. */
  labelStride?: number;
}

export function UptimeTrendCard({ labels, values, lastDate, labelStride = 1 }: UptimeTrendCardProps) {
  const width = 560;
  const height = 200;
  const padding = 32;
  const min = 98;
  const max = 100;

  const points = values.map((v, i) => {
    const x = padding + (i / (values.length - 1)) * (width - padding * 2);
    const y = height - padding - ((v - min) / (max - min)) * (height - padding * 2);
    return { x, y, v };
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${linePath} L${points[points.length - 1].x},${height - padding} L${points[0].x},${height - padding} Z`;
  const gridValues = [98.0, 98.5, 99.0, 99.5, 100.0];
  const last = points[points.length - 1];

  return (
    <Card>
      <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">Uptime Trend</h3>
        <Select options={["Last 30 Days", "Last 7 Days", "Last 90 Days"]} className="w-36" />
      </div>
      <p className="mb-3 text-sm text-slate-500">Platform uptime over the last 30 days.</p>
      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height + 20}`} className="w-full min-w-[420px]" preserveAspectRatio="xMidYMid meet">
          {gridValues.map((g) => {
            const y = height - padding - ((g - min) / (max - min)) * (height - padding * 2);
            return (
              <g key={g}>
                <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#f1f5f9" strokeWidth={1} />
                <text x={0} y={y + 4} fontSize={11} fill="#94a3b8">
                  {g.toFixed(1)}%
                </text>
              </g>
            );
          })}
          <defs>
            <linearGradient id="uptimeTrendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#uptimeTrendFill)" />
          <path d={linePath} fill="none" stroke="#3b82f6" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={i === points.length - 1 ? 5 : 2.5} fill="#3b82f6" stroke="white" strokeWidth={1.5} />
          ))}
          {labels.map(
            (label, i) =>
              i % labelStride === 0 && (
                <text key={label} x={points[i].x} y={height + 14} fontSize={11} fill="#94a3b8" textAnchor="middle">
                  {label}
                </text>
              ),
          )}
        </svg>
        <div
          className="pointer-events-none absolute rounded-lg border border-slate-100 bg-white px-3 py-1.5 text-xs shadow-popover"
          style={{ left: `${(last.x / width) * 100}%`, top: `${(last.y / (height + 20)) * 100}%`, transform: "translate(-100%, -120%)" }}
        >
          <p className="font-medium text-ink-900">{lastDate}</p>
          <p className="font-semibold text-brand-600">{last.v.toFixed(2)}%</p>
        </div>
      </div>
    </Card>
  );
}
