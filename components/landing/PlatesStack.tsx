/**
 * The four plates from the hero, drawn so a timeline can pull them apart.
 * Each plate is a <g data-plate={i}> (0 = bottom), each label a
 * <g data-plate-label={i}>. Everything else is static. Same shapes and
 * gradients as HeroArt, with a unique id prefix so both can share a page.
 */

const PLATE = 330;
const SQUASH = 0.55;
const CX = 300;
const BASE_Y = 400;

export const PLATE_STEPS = [
  { key: "Treasury", note: "USDC, funded once" },
  { key: "Agent draft", note: "18 lines prepared" },
  { key: "Approval", note: "one signature" },
  { key: "Payout", note: "settled in 4s" },
];

function Plate({ tint }: { tint: boolean }) {
  const t = `translate(${CX} ${BASE_Y}) scale(1 ${SQUASH}) rotate(45)`;
  const half = PLATE / 2;
  return (
    <>
      <ellipse
        cx={CX}
        cy={BASE_Y + 26}
        rx={250}
        ry={44}
        fill="#0E1A14"
        opacity={0.07}
        filter="url(#stack-blur)"
      />
      <rect
        x={-half}
        y={-half}
        width={PLATE}
        height={PLATE}
        rx={30}
        transform={`translate(0 12) ${t}`}
        fill={tint ? "#B9E4C9" : "#DCE3DE"}
      />
      <rect
        x={-half}
        y={-half}
        width={PLATE}
        height={PLATE}
        rx={30}
        transform={t}
        fill={tint ? "url(#stack-plate-mint)" : "url(#stack-plate-white)"}
        stroke={tint ? "#C9EBD6" : "#EDF0EE"}
      />
    </>
  );
}

function Coin({ x, y, r, ink }: { x: number; y: number; r: number; ink?: boolean }) {
  const ry = r * 0.6;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={8} rx={r} ry={ry} fill={ink ? "#08110D" : "#0A9200"} />
      <ellipse
        cx={0}
        cy={0}
        rx={r}
        ry={ry}
        fill={ink ? "url(#stack-coin-ink)" : "url(#stack-coin-mint)"}
      />
      <path
        d={`M ${-r * 0.3} ${ry * 0.18} L 0 ${-ry * 0.3} L ${r * 0.3} ${ry * 0.18}`}
        fill="none"
        stroke={ink ? "#12FF80" : "#FFFFFF"}
        strokeWidth={r * 0.14}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export default function PlatesStack({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 780 600"
      className={className}
      role="img"
      aria-label="Four plates, one for each step of a payroll run, lifting apart as the steps are read"
    >
      <defs>
        <filter id="stack-blur" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <linearGradient id="stack-plate-white" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F1F5F2" />
        </linearGradient>
        <linearGradient id="stack-plate-mint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EAF9F0" />
          <stop offset="1" stopColor="#CDEEDA" />
        </linearGradient>
        <linearGradient id="stack-coin-mint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7DF5B3" />
          <stop offset="1" stopColor="#12FF80" />
        </linearGradient>
        <linearGradient id="stack-coin-ink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2A3A31" />
          <stop offset="1" stopColor="#0E1A14" />
        </linearGradient>
      </defs>

      {PLATE_STEPS.map((s, i) => (
        <g key={s.key} data-plate={i}>
          <Plate tint={i % 2 === 0} />
          {i === 0 && <Coin x={118} y={430} r={34} />}
          {i === 1 && <Coin x={468} y={404} r={32} />}
          {i === 3 && <Coin x={300} y={352} r={36} ink />}
          <g data-plate-label={i} opacity={0}>
            <line
              x1={CX + 190}
              y1={BASE_Y - 8}
              x2={CX + 236}
              y2={BASE_Y - 8}
              stroke="#0E1A14"
              strokeOpacity={0.3}
            />
            <text
              x={CX + 246}
              y={BASE_Y - 12}
              fontFamily="var(--font-mono)"
              fontSize="12"
              letterSpacing="1.6"
              fill="#0E1A14"
            >
              {`0${i + 1} ${s.key.toUpperCase()}`}
            </text>
            <text
              x={CX + 246}
              y={BASE_Y + 6}
              fontFamily="var(--font-mono)"
              fontSize="11"
              fill="#5B6B62"
            >
              {s.note}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}
