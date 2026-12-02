/** Circuit lines with signals that travel along them. Original artwork, decorative only. */
const traces = [
  "M-20 190H180a20 20 0 0 1 20 20v60",
  "M300 240v-40a30 30 0 0 1 30-30H640a30 30 0 0 0 30-30v-30a30 30 0 0 1 30-30H900",
  "M560 220H820a30 30 0 0 0 30-30v-40a30 30 0 0 1 30-30h200a30 30 0 0 0 30-30V30",
  "M1460 180H1230a30 30 0 0 1-30-30v-30a30 30 0 0 0-30-30H980",
  "M1460 120h-120a24 24 0 0 1-24-24V70a24 24 0 0 0-24-24H1110",
  "M940 240v-20a30 30 0 0 1 30-30h180a30 30 0 0 0 30-30",
];
const nodes = [
  [900, 80],
  [1110, 30],
  [980, 90],
  [300, 210],
  [560, 220],
];

export function SignalField({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" className={`signals ${className}`} data-live="off" aria-hidden="true">
      <g fill="none" stroke="#9db8ff" strokeOpacity=".22" strokeWidth="1.500">
        {traces.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="none" strokeWidth="2.500" strokeLinecap="round">
        {traces.map((d, i) => (
          <path key={d} d={d} pathLength={100} className="signal" stroke={i % 3 === 1 ? "#ffffff" : "#5ce1ff"} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <rect key={i} x={x - 6} y={y - 6} width="12" height="12" rx="4" fill="#001651" stroke="#9db8ff" strokeOpacity=".6" strokeWidth="1.500" className="signal-node" style={{ "--i": i } as React.CSSProperties} />
      ))}
    </svg>
  );
}
