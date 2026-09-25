interface SparklineProps {
  data: number[];
  color?: string;
  height?: number;
}

/** Minimal dependency-free sparkline: a thin trend line with no axes, for compact metric tiles. */
export function Sparkline({ data, color = "#3b82f6", height = 28 }: SparklineProps) {
  const width = 100;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return `${x},${y}`;
  });

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-7 w-full" preserveAspectRatio="none">
      <polyline points={points.join(" ")} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
