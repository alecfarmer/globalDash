"use client";

export function Ring({
  value,
  max = 1,
  size = 64,
  thickness = 8,
  color = "var(--accent)",
  trackColor = "var(--border)",
  label,
  showValue,
}: {
  value: number;
  max?: number;
  size?: number;
  thickness?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  showValue?: string;
}) {
  const radius = (size - thickness) / 2;
  const circ = 2 * Math.PI * radius;
  const pct = Math.min(1, Math.max(0, value / max));
  const dash = circ * pct;

  return (
    <div className="flex flex-col items-center gap-1 ring-vibe" style={{ color }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={thickness}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dasharray 0.4s ease" }}
        />
        {showValue && (
          <text
            x="50%"
            y="50%"
            dominantBaseline="middle"
            textAnchor="middle"
            fontSize={size / 4.5}
            fontFamily="var(--font-display)"
            fontWeight={600}
            fill="var(--fg)"
          >
            {showValue}
          </text>
        )}
      </svg>
      {label && (
        <span className="text-[10px] uppercase tracking-wider" style={{ color: "var(--fg-subtle)" }}>
          {label}
        </span>
      )}
    </div>
  );
}
