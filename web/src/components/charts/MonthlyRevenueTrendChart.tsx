interface MonthlyRevenueTrendChartProps {
  labels: string[];
  values: number[];
  trendLabel: string;
}

function formatCurrency(v: number) {
  return v >= 1000 ? `${Math.round(v / 1000)}K` : `${v}`;
}

export function MonthlyRevenueTrendChart({ labels, values, trendLabel }: MonthlyRevenueTrendChartProps) {
  const width = 320;
  const height = 160;
  const padding = 30;
  const max = Math.max(...values) * 1.15;

  const points = values.map((v, i) => {
    const x = padding + (i / (values.length - 1)) * (width - padding * 2);
    const y = height - padding - (v / max) * (height - padding * 2);
    return { x, y, v };
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${linePath} L${points[points.length - 1].x},${height - padding} L${points[0].x},${height - padding} Z`;
  const gridValues = [0, 0.5, 1].map((f) => Math.round(f * max));
  const last = points[points.length - 1];

  return (
    <div className="rounded-lg border border-slate-100 p-4">
      <h4 className="text-sm font-semibold text-ink-900">Monthly Revenue Trend</h4>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-xs text-slate-500">Total Revenue</span>
        <span className="text-lg font-bold text-ink-900">${values[values.length - 1].toLocaleString()}</span>
        <span className="text-xs font-medium text-emerald-600">{trendLabel}</span>
      </div>
      <div className="relative mt-2 w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height + 16}`} className="w-full min-w-[260px]" preserveAspectRatio="xMidYMid meet">
          {gridValues.map((g) => {
            const y = height - padding - (g / max) * (height - padding * 2);
            return (
              <g key={g}>
                <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#f1f5f9" strokeWidth={1} />
                <text x={0} y={y + 4} fontSize={10} fill="#94a3b8">
                  {formatCurrency(g)}
                </text>
              </g>
            );
          })}
          <defs>
            <linearGradient id="revenueTrendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#revenueTrendFill)" />
          <path d={linePath} fill="none" stroke="#3b82f6" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={i === points.length - 1 ? 5 : 2.5} fill="#3b82f6" stroke="white" strokeWidth={1.5} />
          ))}
          {labels.map((label, i) => (
            <text key={label} x={points[i].x} y={height + 12} fontSize={10} fill="#94a3b8" textAnchor="middle">
              {label}
            </text>
          ))}
        </svg>
        <div
          className="pointer-events-none absolute rounded-lg border border-slate-100 bg-white px-2.5 py-1.5 text-[11px] shadow-popover"
          style={{ left: `${(last.x / width) * 100}%`, top: `${(last.y / (height + 16)) * 100}%`, transform: "translate(-100%, -125%)" }}
        >
          <p className="font-medium text-ink-900">Nov 2024</p>
          <p className="font-semibold text-brand-600">${last.v.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
