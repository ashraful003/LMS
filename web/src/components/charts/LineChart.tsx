interface LineChartProps {
  data: { label: string; value: number }[];
  max?: number;
  /** Formats gridline and axis values. Defaults to percentage (existing behavior). */
  formatValue?: (value: number) => string;
}

/** Dependency-free SVG line + area chart for simple trend cards. */
export function LineChart({ data, max = 100, formatValue = (v) => `${v}%` }: LineChartProps) {
  const width = 560;
  const height = 200;
  const padding = 24;

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - (d.value / max) * (height - padding * 2);
    return { x, y };
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${linePath} L${points[points.length - 1].x},${height - padding} L${points[0].x},${height - padding} Z`;

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * max));

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height + 24}`} className="w-full min-w-[420px]" preserveAspectRatio="xMidYMid meet">
        {gridLines.map((g) => {
          const y = height - padding - (g / max) * (height - padding * 2);
          return (
            <g key={g}>
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#f1f5f9" strokeWidth={1} />
              <text x={0} y={y + 4} fontSize={11} fill="#94a3b8">
                {formatValue(g)}
              </text>
            </g>
          );
        })}

        <defs>
          <linearGradient id="lineChartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
        </defs>

        <path d={areaPath} fill="url(#lineChartFill)" />
        <path d={linePath} fill="none" stroke="#3b82f6" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={4} fill="#3b82f6" stroke="white" strokeWidth={2} />
        ))}

        {data.map((d, i) => (
          <text key={d.label} x={points[i].x} y={height + 18} fontSize={11} fill="#94a3b8" textAnchor="middle">
            {d.label}
          </text>
        ))}
      </svg>
    </div>
  );
}
