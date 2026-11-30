/**
 * The hero illustration: three pay slips stacked in isometric view, a lock
 * standing on the top one, and a line rising through them. Pure SVG in the
 * site palette (mint, accent green, hairlines), no shadows, no raster.
 */

const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);
const ORIGIN = { x: 290, y: 150 };

/** Project a point on the isometric floor (x right-back, y right-front, z up). */
function iso(x: number, y: number, z = 0): [number, number] {
  return [ORIGIN.x + (x - y) * COS, ORIGIN.y + (x + y) * SIN - z];
}

function pts(list: [number, number][]) {
  return list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

/** A flat card on the floor at height z, as a closed polygon. */
function card(w: number, d: number, z: number) {
  return pts([iso(0, 0, z), iso(w, 0, z), iso(w, d, z), iso(0, d, z)]);
}

/** A thick rounded stroke lying flat on the card: a "line of text". */
function textLine(x: number, y: number, len: number, z: number) {
  const [x1, y1] = iso(x, y, z);
  const [x2, y2] = iso(x + len, y, z);
  return { x1, y1, x2, y2 };
}

const W = 300;
const D = 200;
const LAYERS = [0, 36, 72]; // bottom to top

export default function HeroArt({ className = "" }: { className?: string }) {
  const [tx, ty] = iso(W * 0.72, D * 0.42, LAYERS[2]); // where the lock stands
  const rise: [number, number][] = [
    iso(-70, 250, 0),
    iso(40, 170, 24),
    iso(130, 190, 12),
    iso(235, 70, 118),
    iso(330, 10, 215),
  ];
  const [ax, ay] = rise[rise.length - 1];
  return (
    <svg
      viewBox="0 0 580 440"
      className={className}
      role="img"
      aria-label="Three pay slips stacked on top of each other, a lock standing on the top one, and a line rising through them"
    >
      <defs>
        <linearGradient id="hero-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E6F6EC" />
          <stop offset="1" stopColor="#D2EFDD" />
        </linearGradient>
        <linearGradient id="hero-lock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#EEF8F2" />
        </linearGradient>
      </defs>

      {/* bottom and middle slips */}
      {LAYERS.slice(0, 2).map((z, i) => (
        <g key={z} opacity={0.55 + i * 0.2}>
          <polygon points={card(W, D, z)} fill="#FBFBFB" stroke="#E5E7E3" />
          <circle cx={iso(44, 40, z)[0]} cy={iso(44, 40, z)[1]} r={11} fill="#E5E7E3" />
          {[0, 1].map((k) => {
            const l = textLine(80, 32 + k * 22, 150 - k * 40, z);
            return (
              <line
                key={k}
                {...l}
                stroke="#E5E7E3"
                strokeWidth={7}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ))}

      {/* top slip, tinted */}
      <polygon points={card(W, D, LAYERS[2])} fill="url(#hero-top)" stroke="#BFE3CC" />
      <circle cx={iso(44, 40, LAYERS[2])[0]} cy={iso(44, 40, LAYERS[2])[1]} r={11} fill="#5B6B62" opacity={0.5} />
      {[0, 1].map((k) => {
        const l = textLine(80, 32 + k * 22, 120 - k * 40, LAYERS[2]);
        return (
          <line
            key={k}
            {...l}
            stroke="#FFFFFF"
            strokeWidth={7}
            strokeLinecap="round"
            opacity={0.9}
          />
        );
      })}

      {/* lock panel standing on the top slip */}
      <g transform={`translate(${tx - 46} ${ty - 118})`}>
        <rect x={-30} y={-14} width={152} height={120} rx={22} fill="#FFFFFF" opacity={0.55} stroke="#E5E7E3" />
        <rect width={92} height={92} rx={18} fill="url(#hero-lock)" stroke="#BFE3CC" />
        <g transform="translate(46 46)" fill="#07751A">
          <rect x={-18} y={-4} width={36} height={28} rx={6} />
          <path
            d="M-11 -4 v-8 a11 11 0 0 1 22 0 v8"
            fill="none"
            stroke="#07751A"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <circle cx={0} cy={9} r={3.5} fill="#E6F6EC" />
          <rect x={-1.5} y={9} width={3} height={7} rx={1.5} fill="#E6F6EC" />
        </g>
      </g>

      {/* the rising line */}
      <polyline
        points={pts(rise)}
        fill="none"
        stroke="#12FF80"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points={pts(rise)}
        fill="none"
        stroke="#07751A"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon
        points={`${ax},${ay - 2} ${ax - 14},${ay + 4} ${ax - 4},${ay + 12}`}
        fill="#07751A"
      />
    </svg>
  );
}
