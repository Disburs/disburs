/**
 * The hero illustration: four glass plates stacked in isometric view with
 * coins resting on and beside them. Inline SVG in the Disburs palette: white
 * and mint plates, mint coins, one ink coin floating at the top left.
 */

const PLATE = 330; // side of the square before the isometric squash
const SQUASH = 0.55;

type Coin = { x: number; y: number; r: number; tone: "mint" | "ink" };

const PLATES: { y: number; tint: boolean }[] = [
  { y: 420, tint: true },
  { y: 352, tint: false },
  { y: 282, tint: true },
  { y: 190, tint: false },
];

const COINS: Coin[] = [
  { x: 96, y: 98, r: 36, tone: "ink" },
  { x: 300, y: 166, r: 40, tone: "mint" },
  { x: 112, y: 428, r: 38, tone: "mint" },
  { x: 512, y: 418, r: 38, tone: "mint" },
];

function Plate({ y, tint }: { y: number; tint: boolean }) {
  const t = `translate(300 ${y}) scale(1 ${SQUASH}) rotate(45)`;
  const half = PLATE / 2;
  return (
    <g>
      <ellipse
        cx={300}
        cy={y + 26}
        rx={250}
        ry={44}
        fill="#0E1A14"
        opacity={0.07}
        filter="url(#hero-blur)"
      />
      {/* the plate's edge, then its face */}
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
        fill={tint ? "url(#hero-plate-mint)" : "url(#hero-plate-white)"}
        stroke={tint ? "#C9EBD6" : "#EDF0EE"}
      />
    </g>
  );
}

function CoinMark({ x, y, r, tone }: Coin) {
  const ry = r * 0.6;
  const face = tone === "ink" ? "url(#hero-coin-ink)" : "url(#hero-coin-mint)";
  const edge = tone === "ink" ? "#08110D" : "#0A9200";
  const ring = tone === "ink" ? "#2A3A31" : "#07751A";
  const mark = tone === "ink" ? "#12FF80" : "#FFFFFF";
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse
        cx={0}
        cy={ry + 10}
        rx={r}
        ry={ry * 0.5}
        fill="#0E1A14"
        opacity={0.12}
        filter="url(#hero-blur)"
      />
      <ellipse cx={0} cy={8} rx={r} ry={ry} fill={edge} />
      <ellipse cx={0} cy={0} rx={r} ry={ry} fill={face} />
      <ellipse
        cx={0}
        cy={0}
        rx={r * 0.78}
        ry={ry * 0.78}
        fill="none"
        stroke={ring}
        strokeOpacity={0.35}
        strokeWidth={1.5}
      />
      <path
        d={`M ${-r * 0.3} ${ry * 0.18} L 0 ${-ry * 0.3} L ${r * 0.3} ${ry * 0.18}`}
        fill="none"
        stroke={mark}
        strokeWidth={r * 0.14}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export default function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 -16 600 572"
      className={className}
      role="img"
      aria-label="Four glass plates stacked on top of each other with coins resting on and beside them"
    >
      <defs>
        <filter id="hero-blur" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <linearGradient id="hero-plate-white" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F1F5F2" />
        </linearGradient>
        <linearGradient id="hero-plate-mint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EAF9F0" />
          <stop offset="1" stopColor="#CDEEDA" />
        </linearGradient>
        <linearGradient id="hero-coin-mint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7DF5B3" />
          <stop offset="1" stopColor="#12FF80" />
        </linearGradient>
        <linearGradient id="hero-coin-ink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2A3A31" />
          <stop offset="1" stopColor="#0E1A14" />
        </linearGradient>
      </defs>

      {/* bottom plate first so each one above overlaps it */}
      <Plate {...PLATES[0]} />
      <CoinMark {...COINS[2]} />
      <CoinMark {...COINS[3]} />
      <Plate {...PLATES[1]} />
      <Plate {...PLATES[2]} />
      <Plate {...PLATES[3]} />
      <CoinMark {...COINS[1]} />
      <CoinMark {...COINS[0]} />
    </svg>
  );
}
