export interface LineSeries {
  id: string;
  label: string;
  color: string;
  dashed?: boolean;
  values: number[];
  /** Show each point's value above/below its marker, e.g. paired rate lines. */
  showValues?: boolean;
  /** Pre-formatted label per point, for series plotted on a normalized scale
   *  but displaying a different unit (e.g. a 0–5 score plotted on a 0–100 axis). */
  displayLabels?: string[];
}

interface MultiLineChartProps {
  labels: string[];
  series: LineSeries[];
  max?: number;
  /** Formats each y-axis gridline value, e.g. percentages vs plain counts. */
  formatY?: (value: number) => string;
}

/** Dependency-free SVG multi-line chart (solid/dashed series) with a shared x-axis. */
export function MultiLineChart({ labels, series, max = 100, formatY = (v) => `${v}%` }: MultiLineChartProps) {
  const width = 560;
  const height = 200;
  const padding = 24;

  const xFor = (i: number) => padding + (i / (labels.length - 1)) * (width - padding * 2);
  const yFor = (v: number) => height - padding - (v / max) * (height - padding * 2);

  const gridLines = [0, max * 0.25, max * 0.5, max * 0.75, max];

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height + 24}`} className="w-full min-w-[420px]" preserveAspectRatio="xMidYMid meet">
        {gridLines.map((g) => {
          const y = yFor(g);
          return (
            <g key={g}>
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#f1f5f9" strokeWidth={1} />
              <text x={0} y={y + 4} fontSize={11} fill="#94a3b8">
                {formatY(g)}
              </text>
            </g>
          );
        })}

        {series.map((s) => {
          const path = s.values.map((v, i) => `${i === 0 ? "M" : "L"}${xFor(i)},${yFor(v)}`).join(" ");
          return (
            <g key={s.id}>
              <path
                d={path}
                fill="none"
                stroke={s.color}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={s.dashed ? "6 5" : undefined}
              />
              {!s.dashed &&
                s.values.map((v, i) => (
                  <g key={i}>
                    <circle cx={xFor(i)} cy={yFor(v)} r={4} fill={s.color} stroke="white" strokeWidth={2} />
                    {s.showValues && (
                      <text
                        x={xFor(i)}
                        y={yFor(v) - 10}
                        fontSize={10}
                        fontWeight={600}
                        fill={s.color}
                        textAnchor="middle"
                      >
                        {s.displayLabels?.[i] ?? formatY(v)}
                      </text>
                    )}
                  </g>
                ))}
            </g>
          );
        })}

        {labels.map((label, i) => (
          <text key={label} x={xFor(i)} y={height + 18} fontSize={11} fill="#94a3b8" textAnchor="middle">
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}
