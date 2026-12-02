/* Original vector artwork for this site. Drawn in code. No photos, stock images, or outside artwork. */
import { seeded } from "../3d/formations";

const W = 1600;
const H = 1100;
const n = (v: number) => Math.round(v * 10) / 10;

type IconName = "lock" | "shield" | "server" | "data" | "phone" | "code";

const icons: Record<IconName, React.ReactNode> = {
  lock: (
    <>
      <path d="M-18-6v-12a18 18 0 0 1 36 0v12" fill="none" stroke="#fff" strokeWidth="8" />
      <rect x="-29" y="-8" width="58" height="44" rx="10" fill="#fff" />
      <circle cy="11" r="6" fill="#0a2a86" />
      <path d="M0 12v12" stroke="#0a2a86" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  shield: (
    <>
      <path d="M0-40C14-29 25-27 36-27 37 18 20 34 0 42-20 34-37 18-36-27-25-27-14-29 0-40Z" fill="#fff" />
      <path d="m-14 0 11 12 18-23" fill="none" stroke="#013dfd" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  server: (
    <>
      {[-27, 0, 27].map((y) => (
        <g key={y}>
          <rect x="-36" y={y - 11} width="72" height="22" rx="6" fill="#fff" />
          <circle cx="-23" cy={y} r="4" fill="#013dfd" />
          <circle cx="-10" cy={y} r="4" fill="#0a2a86" />
        </g>
      ))}
    </>
  ),
  data: (
    <>
      <path d="M-32-26v52c0 8 14 14 32 14s32-6 32-14v-52" fill="#fff" />
      <ellipse cy="-26" rx="32" ry="13" fill="#fff" stroke="#0a2a86" strokeWidth="4" />
      <path d="M-32-4c0 8 14 13 32 13s32-5 32-13M-32 15c0 8 14 13 32 13s32-5 32-13" fill="none" stroke="#0a2a86" strokeWidth="4" />
    </>
  ),
  phone: (
    <>
      <rect x="-23" y="-40" width="46" height="80" rx="10" fill="#fff" />
      <rect x="-16" y="-30" width="32" height="52" rx="3" fill="#0a2a86" />
      <circle cy="31" r="4.5" fill="#0a2a86" />
    </>
  ),
  code: <path d="m-16-22-22 22 22 22M16-22 38 0 16 22M8-31-8 31" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />,
};

function Badge({ icon, x, y, s = 1, id }: { icon: IconName; x: number; y: number; s?: number; id: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-92" y="-92" width="184" height="184" rx="62" fill="#2f66ff" opacity=".16" />
      <rect x="-72" y="-72" width="144" height="144" rx="46" fill={`url(#${id}-badge)`} stroke="#cfe0ff" strokeWidth="3" />
      {icons[icon]}
    </g>
  );
}

function Defs({ id, children }: { id: string; children?: React.ReactNode }) {
  return (
    <defs>
      <linearGradient id={`${id}-badge`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#2f6bff" />
        <stop offset="1" stopColor="#0a2a86" />
      </linearGradient>
      <radialGradient id={`${id}-glow`}>
        <stop stopColor="#2f66ff" stopOpacity=".9" />
        <stop offset="1" stopColor="#2f66ff" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-night`} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#000d3c" />
        <stop offset="1" stopColor="#052a8c" />
      </linearGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#3f79ff" stopOpacity=".5" />
        <stop offset="1" stopColor="#04206f" stopOpacity=".82" />
      </linearGradient>
      <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#ffffff" />
        <stop offset=".55" stopColor="#c3d2f5" />
        <stop offset="1" stopColor="#6d86c4" />
      </linearGradient>
      {children}
    </defs>
  );
}

function Chart({ id, kind, w, h }: { id: string; kind: "bars" | "line" | "nodes"; w: number; h: number }) {
  const rnd = seeded(kind.length * 31);
  const pts = Array.from({ length: 9 }, (_, i) => [n(w * 0.1 + i * w * 0.1), n(h * 0.74 - i * h * 0.05 - Math.sin(i * 1.5) * h * 0.11)]);
  const dots = Array.from({ length: 10 }, (_, i) => [n(w / 2 + Math.cos(i * 2.4) * w * (0.08 + i * 0.034)), n(h / 2 + Math.sin(i * 2.4) * h * (0.08 + i * 0.03))]);
  return (
    <g>
      <rect width={w} height={h} rx="28" fill={`url(#${id}-glass)`} stroke="#cfe0ff" strokeWidth="2.5" />
      {[0.25, 0.5, 0.75].map((t) => (
        <path key={t} d={`M${w * 0.07} ${h * t}H${w * 0.93}`} stroke="#9db8ff" strokeWidth="1.5" opacity=".35" />
      ))}
      {kind === "bars" &&
        Array.from({ length: 9 }, (_, i) => {
          const v = n(h * (0.16 + i * 0.05 + rnd() * 0.2));
          return <rect key={i} x={n(w * 0.09 + i * w * 0.094)} y={n(h * 0.88 - v)} width={n(w * 0.055)} height={v} rx="6" fill={i === 7 ? "#5ce1ff" : "#7ea6ff"} />;
        })}
      {kind === "line" && (
        <>
          <path d={`M${pts.map((p) => p.join(" ")).join("L")}L${n(w * 0.9)} ${n(h * 0.88)}H${n(w * 0.1)}Z`} fill="#5ce1ff" opacity=".2" />
          <path d={`M${pts.map((p) => p.join(" ")).join("L")}`} fill="none" stroke="#5ce1ff" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
          {pts.map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="7" fill="#fff" />
          ))}
        </>
      )}
      {kind === "nodes" && (
        <>
          {dots.slice(1).map(([x, y], i) => (
            <path key={i} d={`M${dots[Math.max(0, i - 1)].join(" ")}L${x} ${y}`} stroke="#9db8ff" strokeWidth="3" />
          ))}
          {dots.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 16 : 10} fill={i % 4 === 0 ? "#5ce1ff" : "#fff"} />
          ))}
        </>
      )}
    </g>
  );
}

/** Row of buildings. All windows are one path, so the drawing stays small. */
function Skyline({ seed, base, count, max, fill, light, opacity = 1, density = 0.4 }: { seed: number; base: number; count: number; max: number; fill: string; light: string; opacity?: number; density?: number }) {
  const rnd = seeded(seed);
  let windows = "";
  let walls = "";
  const step = W / count;
  for (let i = 0; i < count; i++) {
    const w = Math.round(step * (0.7 + rnd() * 0.4));
    const h = Math.round(max * (0.25 + rnd() ** 1.6 * 0.75));
    const x = Math.round(i * step + rnd() * 12);
    walls += `M${x} ${base}v${-h}h${w}v${h}z`;
    if (rnd() > 0.7) walls += `M${x + Math.round(w / 2) - 2} ${base - h}v-40h4v40z`;
    for (let a = 12; a < w - 14; a += 20) for (let b = 16; b < h - 10; b += 26) if (rnd() < density) windows += `M${x + a} ${base - h + b}h9v12h-9z`;
  }
  return (
    <g>
      <path d={walls} fill={fill} />
      <path d={windows} fill={light} opacity={opacity} />
    </g>
  );
}

function Rack({ x, y, w, h, seed }: { x: number; y: number; w: number; h: number; seed: number }) {
  const rnd = seeded(seed);
  const rows = 12;
  let blue = "";
  let cyan = "";
  let units = "";
  for (let r = 0; r < rows; r++) {
    const yy = y + 14 + (r * (h - 20)) / rows;
    units += `M${x + 10} ${n(yy)}h${w - 20}v${n((h - 20) / rows - 8)}h${20 - w}z`;
    for (let k = 0; k < 6; k++) {
      if (rnd() < 0.35) continue;
      const d = `M${x + 20 + k * 15} ${n(yy + (h - 20) / rows / 2 - 8)}h8v8h-8z`;
      if (rnd() > 0.75) cyan += d;
      else blue += d;
    }
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#041a5c" stroke="#1d4bc4" strokeWidth="2" />
      <path d={units} fill="#0a2d8d" />
      <path d={blue} fill="#4f86ff" />
      <path d={cyan} fill="#5ce1ff" />
    </g>
  );
}

const svgProps = { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: "xMidYMid slice", className: "block size-full", role: "img" } as const;

export function CloudScene({ label }: { label: string }) {
  const id = "cloud";
  const cx = W / 2;
  const badges: [IconName, number, number, number][] = [["lock", 345, 250, 1.05], ["shield", 1255, 250, 1.05], ["server", 255, 560, 0.95], ["data", 1345, 560, 0.95], ["phone", 480, 800, 0.82], ["code", 1120, 800, 0.82]];
  return (
    <svg {...svgProps} aria-label={label}>
      <Defs id={id}>
        <linearGradient id="cloud-puff" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#8fb2ff" />
        </linearGradient>
      </Defs>
      <rect width={W} height={H} fill="url(#cloud-night)" />
      <g opacity=".62">
        {Array.from({ length: 11 }, (_, i) => (
          <Rack key={i} x={14 + i * 144} y={130} w={132} h={640} seed={i + 3} />
        ))}
      </g>
      <path d={`M0 770H${W}V${H}H0Z`} fill="#02104a" />
      <path d={`M0 770H${W}`} stroke="#2f66ff" strokeWidth="2" opacity=".6" />
      <circle cx={cx} cy="470" r="620" fill="url(#cloud-glow)" opacity=".75" />
      {badges.map(([k, x, y]) => (
        <path key={k} d={`M${x} ${y}Q${(x + cx) / 2} ${(y + 430) / 2 + 60} ${cx} 430`} fill="none" stroke="#8fb2ff" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${cx - 176 + i * 44} 520L${cx - 100 + i * 25} 800`} stroke={i % 3 ? "#8fb2ff" : "#5ce1ff"} strokeWidth="4" opacity=".85" />
      ))}
      <path d={`M${cx - 190} 540a112 112 0 0 1-18-222 150 150 0 0 1 272-66 128 128 0 0 1 178 102 100 100 0 0 1-22 186Z`} fill="url(#cloud-puff)" />
      {badges.map(([k, x, y, s]) => (
        <Badge key={k} id={id} icon={k} x={x} y={y} s={s} />
      ))}
      <g transform={`translate(${cx} 0)`}>
        <path d="M-520 1010H520L600 1100H-600Z" fill="#0b2f96" />
        <rect x="-240" y="700" width="480" height="296" rx="20" fill="#dbe5fb" />
        <g transform="translate(-222 718)">
          <rect width="444" height="260" rx="10" fill="#031a63" />
          <Chart id={id} kind="bars" w={444} h={260} />
        </g>
        <path d="M-320 996H320L352 1026a14 14 0 0 1-12 12H-340a14 14 0 0 1-12-12Z" fill="url(#cloud-metal)" />
      </g>
    </svg>
  );
}

export function NetworkScene({ label }: { label: string }) {
  const id = "net";
  const [cx, cy, R] = [W / 2, 520, 285];
  const rnd = seeded(11);
  const pts = Array.from({ length: 64 }, (_, i) => {
    const y = 1 - (i / 63) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996 + 0.6;
    return { x: n(cx + Math.cos(a) * r * R), y: n(cy + y * R), z: Math.sin(a) * r };
  });
  const front = pts.filter((p) => p.z > -0.25);
  let web = "";
  front.forEach((p, i) => {
    front
      .map((q, k) => ({ k, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 }))
      .sort((a, b) => a.d - b.d)
      .slice(1, 4)
      .forEach(({ k }) => {
        if (k < i) return;
        const q = front[k];
        web += `M${p.x} ${p.y}Q${n((p.x + q.x) / 2 + ((p.x + q.x) / 2 - cx) * 0.07)} ${n((p.y + q.y) / 2 + ((p.y + q.y) / 2 - cy) * 0.07)} ${q.x} ${q.y}`;
      });
  });
  const badges: [IconName, number, number, number][] = [["code", 250, 300, 0.9], ["phone", 520, 140, 0.72], ["shield", 1080, 140, 0.72], ["lock", 1350, 300, 0.9], ["data", 320, 720, 0.82], ["server", 1280, 720, 0.82]];
  return (
    <svg {...svgProps} aria-label={label}>
      <Defs id={id}>
        <radialGradient id="net-globe" cx=".35" cy=".3" r=".9">
          <stop stopColor="#1d56f0" />
          <stop offset=".6" stopColor="#04206f" />
          <stop offset="1" stopColor="#010d3c" />
        </radialGradient>
      </Defs>
      <rect width={W} height={H} fill="url(#net-night)" />
      <Skyline seed={5} base={800} count={20} max={560} fill="#03195c" light="#6f9bff" opacity={0.5} density={0.3} />
      <Skyline seed={21} base={830} count={13} max={330} fill="#010e40" light="#b9ccff" opacity={0.65} density={0.3} />
      <path d={`M0 826H${W}V${H}H0Z`} fill="#021452" />
      {Array.from({ length: 15 }, (_, i) => (
        <path key={i} d={`M${cx} 640L${-900 + i * 243} ${H + 60}`} stroke="#2f66ff" strokeWidth="1.5" opacity=".3" clipPath="url(#net-floor)" />
      ))}
      <clipPath id="net-floor">
        <rect y="826" width={W} height={H} />
      </clipPath>
      {[230, 340, 470].map((r, i) => (
        <ellipse key={r} cx={cx} cy="930" rx={r * 1.25} ry={r * 0.24} fill="none" stroke={i ? "#2f66ff" : "#5ce1ff"} strokeWidth={4 - i} opacity={0.9 - i * 0.25} />
      ))}
      <circle cx={cx} cy={cy} r="560" fill="url(#net-glow)" opacity=".6" />
      {badges.map(([k, x, y]) => {
        const a = Math.atan2(y - cy, x - cx);
        return (
          <g key={k}>
            <path d={`M${n(cx + Math.cos(a) * R)} ${n(cy + Math.sin(a) * R)}Q${n((x + cx) / 2)} ${n((y + cy) / 2 - 90)} ${x} ${y}`} fill="none" stroke="#8fb2ff" strokeWidth="4" />
            <path d={`M${x} ${y}V${860 + rnd() * 60}`} stroke="#2f66ff" strokeWidth="2" strokeDasharray="3 10" />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={R} fill="url(#net-globe)" stroke="#5c8cff" strokeWidth="3" />
      <path d={web} fill="none" stroke="#7ea6ff" strokeWidth="2.5" opacity=".75" />
      {front.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={i % 8 === 0 ? 13 : 5.5} fill={i % 8 === 0 ? "#fff" : "#5ce1ff"} />
      ))}
      {badges.map(([k, x, y, s]) => (
        <Badge key={k} id={id} icon={k} x={x} y={y} s={s} />
      ))}
    </svg>
  );
}

export function AiScene({ label }: { label: string }) {
  const id = "ai";
  const bone = (x1: number, y1: number, x2: number, y2: number, w: number) => (
    <g key={`${x1}${y1}${x2}`}>
      <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#0a2a86" strokeWidth={w + 8} strokeLinecap="round" />
      <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#d4dffa" strokeWidth={w} strokeLinecap="round" />
      <path d={`M${x1} ${n(y1 - w * 0.2)}L${x2} ${n(y2 - w * 0.2)}`} stroke="#fff" strokeWidth={w * 0.3} strokeLinecap="round" />
      <circle cx={x1} cy={y1} r={w * 0.34} fill="#0a2a86" />
      <circle cx={x1} cy={y1} r={w * 0.16} fill="#5ce1ff" />
    </g>
  );
  const finger = (pts: [number, number][], w: number) => pts.slice(1).map((p, i) => bone(pts[i][0], pts[i][1], p[0], p[1], w - i * 7));
  return (
    <svg {...svgProps} aria-label={label}>
      <Defs id={id} />
      <rect width={W} height={H} fill="url(#ai-night)" />
      <g opacity=".4">
        {Array.from({ length: 11 }, (_, i) => (
          <Rack key={i} x={14 + i * 144} y={90} w={132} h={780} seed={i + 40} />
        ))}
      </g>
      <circle cx="960" cy="520" r="640" fill="url(#ai-glow)" opacity=".8" />
      <g transform="matrix(1 -.1 0 1 860 250)">
        <Chart id={id} kind="line" w={600} h={380} />
      </g>
      <g transform="matrix(1 -.1 0 1 1120 590)">
        <Chart id={id} kind="bars" w={400} h={270} />
      </g>
      <g transform="matrix(1 -.1 0 1 800 690)">
        <Chart id={id} kind="nodes" w={290} h={220} />
      </g>
      {[90, 60, 32].map((r, i) => (
        <rect key={r} x={905 - r} y={497 - r} width={r * 2} height={r * 2} rx={r * 0.62} fill="none" stroke="#5ce1ff" strokeWidth="4" opacity={0.3 + i * 0.3} />
      ))}
      {finger([[560, 700], [662, 740], [700, 800], [672, 838]], 62)}
      {finger([[572, 650], [690, 676], [748, 738], [716, 786]], 66)}
      {finger([[572, 596], [704, 598], [782, 650], [760, 704]], 68)}
      <path d="M-60 1010 250 780 372 900 60 1180Z" fill="#c3d2f5" stroke="#0a2a86" strokeWidth="8" />
      <path d="M-40 1000 240 792 278 830-10 1048Z" fill="#fff" opacity=".75" />
      <path d="M70 1010 258 866" stroke="#0a2a86" strokeWidth="30" strokeLinecap="round" />
      <path d="M70 1010 258 866" stroke="#2f7bff" strokeWidth="10" strokeLinecap="round" />
      <path d="M228 762 378 922" stroke="#0a2a86" strokeWidth="58" strokeLinecap="round" />
      <path d="M232 766 374 918" stroke="#5ce1ff" strokeWidth="8" strokeLinecap="round" />
      <path d="M286 700Q330 560 452 520L560 510Q622 522 622 590L612 716Q598 780 520 800L424 874Q372 900 336 852Z" fill="url(#ai-metal)" stroke="#0a2a86" strokeWidth="8" strokeLinejoin="round" />
      <rect x="398" y="600" width="142" height="142" rx="46" fill="#0a2a86" />
      <rect x="426" y="628" width="86" height="86" rx="28" fill="none" stroke="#5ce1ff" strokeWidth="8" />
      <circle cx="469" cy="671" r="14" fill="#fff" />
      {finger([[560, 548], [706, 506], [820, 492], [900, 497]], 72)}
      {finger([[428, 556], [486, 436], [586, 388]], 72)}
      <circle cx="918" cy="497" r="13" fill="#fff" />
    </svg>
  );
}

export function BoardroomScene({ label }: { label: string }) {
  const id = "room";
  const stripes = Array.from({ length: 13 }, (_, i) => i);
  const stars: string[] = [];
  for (let r = 0; r < 9; r++)
    for (let k = 0; k < (r % 2 ? 5 : 6); k++) {
      const x = ((r % 2 ? 2 : 1) + k * 2) * 13.3;
      const y = (r + 1) * 11.3;
      stars.push(`${Array.from({ length: 10 }, (_, s) => `${s ? "L" : "M"}${n(x + Math.cos((s * Math.PI) / 5 - Math.PI / 2) * (s % 2 ? 2.2 : 5.4))} ${n(y + Math.sin((s * Math.PI) / 5 - Math.PI / 2) * (s % 2 ? 2.2 : 5.4))}`).join("")}Z`);
    }
  const wave = (y: number) => `C130 ${y - 34} 260 ${y + 40} 400 ${y + 10}`;
  const chair = (x: number, s: number) => (
    <g key={x} transform={`translate(${x} 640) scale(${s})`}>
      <rect x="-82" y="-70" width="164" height="200" rx="30" fill="#0b1d4f" />
      {[-40, 0, 40].map((y) => (
        <path key={y} d={`M-66 ${y}H66`} stroke="#24408f" strokeWidth="5" strokeLinecap="round" />
      ))}
      <path d="M-96 70v60M96 70v60" stroke="#c3d2f5" strokeWidth="12" strokeLinecap="round" />
    </g>
  );
  return (
    <svg {...svgProps} aria-label={label}>
      <Defs id={id}>
        <linearGradient id="room-sky" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#1f5fe0" />
          <stop offset=".55" stopColor="#8db4ff" />
          <stop offset="1" stopColor="#eaf1ff" />
        </linearGradient>
        <linearGradient id="room-wood" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#7a4a2c" />
          <stop offset="1" stopColor="#3a2114" />
        </linearGradient>
        <clipPath id="room-flag">
          <path d={`M0 0${wave(0)}V234${"C260 264 130 190 0 224"}Z`} />
        </clipPath>
      </Defs>
      <rect width={W} height={H} fill="url(#room-sky)" />
      <circle cx="1190" cy="350" r="330" fill="#fff" opacity=".35" />
      <Skyline seed={9} base={720} count={17} max={520} fill="#7fa3ea" light="#cfe0ff" opacity={0.75} density={0.5} />
      <Skyline seed={33} base={720} count={11} max={330} fill="#416cc8" light="#b9d0ff" opacity={0.7} density={0.5} />
      <path d={`M0 0H${W}V70H0ZM0 690H${W}V${H}H0Z`} fill="#0f2a6e" />
      {[0, 320, 640, 960, 1280, 1600].map((x) => (
        <path key={x} d={`M${x} 70V690`} stroke="#12275f" strokeWidth="18" />
      ))}
      {[0, 400, 800, 1200].map((x) => (
        <path key={x} d={`M${x} 690L${x + 320} 70H${x + 400}L${x + 80} 690Z`} fill="#fff" opacity=".07" />
      ))}
      <path d={`M60 70H1540`} stroke="#eaf1ff" strokeWidth="6" opacity=".7" />
      {[520, 790, 1060, 1330].map((x, i) => chair(x, 0.92 + (i % 2) * 0.03))}
      <path d="M250 800 420 740H1400L1580 800 1700 1100H-60Z" fill="url(#room-wood)" />
      <path d="M250 800 420 740H1400L1580 800Z" fill="#fff" opacity=".07" />
      <path d="M700 742H1080L1240 1100H620Z" fill="#fff" opacity=".1" />
      <g transform="translate(660 180)">
        <Chart id={id} kind="bars" w={420} h={270} />
      </g>
      <g transform="translate(1120 240)">
        <Chart id={id} kind="line" w={350} h={230} />
      </g>
      <path d="M640 900 820 890 850 960 655 972ZM960 840 1090 836 1108 886 970 892Z" fill="#fff" />
      <path d="M678 918 790 911M684 938 800 930M990 853 1072 850M994 868 1078 864" stroke="#9fb0d3" strokeWidth="6" strokeLinecap="round" />
      <g transform="translate(1160 770)">
        <path d="M0-30 20 110H300L322-30a10 10 0 0 0-10-12H10A10 10 0 0 0 0-30Z" fill="#c3d2f5" />
        <path d="M18-24 34 96H286L304-24Z" fill="#05236f" />
        <path d="m60 64 50-34 46 20 60-50 40 22" fill="none" stroke="#5ce1ff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-10 110H330L372 180H-40Z" fill="url(#room-metal)" />
      </g>
      <g transform="translate(250 400)">
        <path d="M0-28V500" stroke="#dfe7fa" strokeWidth="13" strokeLinecap="round" />
        <circle cy="-40" r="17" fill="#e0b85c" />
        <g transform="translate(6 -4)">
          <g clipPath="url(#room-flag)">
            <rect y="-50" width="420" height="340" fill="#fff" />
            {stripes
              .filter((i) => i % 2 === 0)
              .map((i) => {
                const y = (i * 234) / 13;
                const b = y + 18;
                return <path key={i} d={`M0 ${n(y)}C130 ${n(y - 34)} 260 ${n(y + 40)} 400 ${n(y + 10)}V${n(b + 10)}C260 ${n(b + 40)} 130 ${n(b - 34)} 0 ${n(b)}Z`} fill="#b22234" />;
              })}
            <path d="M0-30C60-30 110-20 160-4V126C110 112 60 104 0 126Z" fill="#3c3b6e" />
            <path d={stars.join("")} fill="#fff" transform="translate(2 -6) skewY(1)" />
            <path d="M120-40C170 60 150 160 130 290H190C220 160 230 60 180-40ZM290-40C330 60 320 160 300 290H350C380 160 380 60 340-40Z" fill="#000b33" opacity=".12" />
          </g>
        </g>
        <path d="M-70 500H70L88 530H-88Z" fill="url(#room-metal)" />
      </g>
    </svg>
  );
}
