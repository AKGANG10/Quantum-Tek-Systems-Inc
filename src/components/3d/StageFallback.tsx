/** Flat drawing of the 3D core. Shown while 3D loads, and when 3D is not available. */
export function StageFallback() {
  const ring = (half: number, width: number, color: string, turn: number, opacity = 1) => (
    <rect
      x={-half}
      y={-half}
      width={half * 2}
      height={half * 2}
      rx={half * 0.6}
      fill="none"
      stroke={color}
      strokeWidth={width}
      opacity={opacity}
      transform={`rotate(${turn}) skewX(${turn / 2})`}
    />
  );
  const cells = Array.from({ length: 25 }, (_, i) => ({ x: (i % 5) - 2, y: Math.floor(i / 5) - 2, i }));
  return (
    <svg className="stage-fallback" viewBox="-220 -220 440 440" role="presentation">
      {ring(120, 3, "#c9d8ff", 12, 0.55)}
      {ring(150, 4, "#0b46ff", -18, 0.9)}
      {ring(182, 1.5, "#c9d8ff", 30, 0.35)}
      <g transform="rotate(-8) skewX(-6)">
        {cells.map(({ x, y, i }) => (
          <rect key={i} x={x * 30 - 13} y={y * 30 - 13} width={26} height={26} rx={6} fill={i % 7 === 0 ? "#0b46ff" : i % 11 === 3 ? "#5ce1ff" : "#0f3196"} />
        ))}
      </g>
    </svg>
  );
}
