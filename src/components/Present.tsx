import { useEffect, useState, type CSSProperties } from "react";
import "./Present.css";

type Props = {
  onOpened: () => void;
};

const UNWRAP_MS = 3200;
const REDUCED_MOTION_UNWRAP_MS = 400;

// Box geometry in SVG user units. Faces going "back" are skewed by SLOPE (dy per dx).
const SLOPE = -0.4375;
const FRONT = { x: 40, y: 160, w: 160, h: 150 };
const DEPTH = 64;
const LID = { overhang: 8, height: 40, overlap: 6, depth: 72 };
const RIBBON = 30;
const COLS = 3;
const ROWS = 4;

type Pt = [number, number];
const back = ([x, y]: Pt, d: number, t = 1): Pt => [x + d * t, y + d * t * SLOPE];
const SKEW_DEG = (Math.atan(SLOPE) * 180) / Math.PI;
const OUTLINE = "#1c2540";
const GOLD = "#f2c14e";
const GOLD_SHADE = "#d9a632";
const GOLD_LIGHT = "#f7d36b";
const pts = (...p: Pt[]) => p.map(([x, y]) => `${x},${y}`).join(" ");

// Body
const RIGHT = FRONT.x + FRONT.w;
const BOTTOM = FRONT.y + FRONT.h;
const RIBBON_X = FRONT.x + (FRONT.w - RIBBON) / 2;
const SIDE = pts([RIGHT, FRONT.y], back([RIGHT, FRONT.y], DEPTH), back([RIGHT, BOTTOM], DEPTH), [RIGHT, BOTTOM]);
// Open top, seen once the lid is off: the inside back wall and inside left wall.
const [BACK_X0, BACK_Y] = back([FRONT.x, FRONT.y], DEPTH);
const [BACK_X1] = back([RIGHT, FRONT.y], DEPTH);
const OPENING = pts([FRONT.x, FRONT.y], [BACK_X0, BACK_Y], [BACK_X1, BACK_Y], [RIGHT, FRONT.y]);
const INSIDE_LEFT = pts([FRONT.x, FRONT.y], [BACK_X0, BACK_Y], [BACK_X0, FRONT.y]);
const INSIDE_BACK = pts([BACK_X0, BACK_Y], [BACK_X1, BACK_Y], [RIGHT, FRONT.y], [BACK_X0, FRONT.y]);
const SIDE_RIBBON = pts(
  back([RIGHT, FRONT.y], DEPTH, 0.42),
  back([RIGHT, FRONT.y], DEPTH, 0.58),
  back([RIGHT, BOTTOM], DEPTH, 0.58),
  back([RIGHT, BOTTOM], DEPTH, 0.42),
);

// Lid
const LX0 = FRONT.x - LID.overhang;
const LX1 = RIGHT + LID.overhang;
const LY0 = FRONT.y + LID.overlap - LID.height;
const LY1 = FRONT.y + LID.overlap;
const LID_TOP = pts([LX0, LY0], back([LX0, LY0], LID.depth), back([LX1, LY0], LID.depth), [LX1, LY0]);
const LID_SIDE = pts([LX1, LY0], back([LX1, LY0], LID.depth), back([LX1, LY1], LID.depth), [LX1, LY1]);
const LID_SIDE_RIBBON = pts(
  back([LX1, LY0], LID.depth, 0.42),
  back([LX1, LY0], LID.depth, 0.58),
  back([LX1, LY1], LID.depth, 0.58),
  back([LX1, LY1], LID.depth, 0.42),
);
const TOP_RIBBON_A = pts(
  [RIBBON_X, LY0],
  [RIBBON_X + RIBBON, LY0],
  back([RIBBON_X + RIBBON, LY0], LID.depth),
  back([RIBBON_X, LY0], LID.depth),
);
const TOP_RIBBON_B = pts(
  back([LX0, LY0], LID.depth, 0.42),
  back([LX1, LY0], LID.depth, 0.42),
  back([LX1, LY0], LID.depth, 0.58),
  back([LX0, LY0], LID.depth, 0.58),
);
const [KNOT_X, KNOT_Y] = back([RIBBON_X + RIBBON / 2, LY0], LID.depth, 0.5);
// Deterministic pseudo-random so each piece flies off in a different (but stable) direction.
function scatter(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function tearStyle(i: number, dirX: number): CSSProperties {
  return {
    "--tx": `${dirX * (90 + scatter(i, 1) * 200)}px`,
    "--ty": `${-60 + scatter(i, 2) * 320}px`,
    "--rot": `${(scatter(i, 3) - 0.5) * 540}deg`,
    "--delay": `${900 + scatter(i, 4) * 450}ms`,
  } as CSSProperties;
}

function WrappingPaper({ id, bg, skew = 0 }: { id: string; bg: string; skew?: number }) {
  return (
    <pattern
      id={id}
      width="60"
      height="60"
      patternUnits="userSpaceOnUse"
      patternTransform={skew ? `skewY(${skew})` : undefined}
    >
      <rect width="60" height="60" fill={bg} />
      {/* Snowflakes */}
      <g stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity="0.9">
        <path d="M12 6 V18 M6.8 9 L17.2 15 M6.8 15 L17.2 9" />
        <path d="M46 40 V50 M41.7 42.5 L50.3 47.5 M41.7 47.5 L50.3 42.5" />
      </g>
      {/* Bauble */}
      <g stroke="#1c2540" strokeWidth="1">
        <path d="M42 4 V8" fill="none" />
        <rect x="39" y="7" width="6" height="4" rx="1" fill="#f2c14e" />
        <circle cx="42" cy="17" r="7" fill="#d7263d" />
        <circle cx="39.5" cy="14.5" r="1.8" fill="#fff" stroke="none" opacity="0.8" />
      </g>
      {/* Santa hat */}
      <g stroke="#1c2540" strokeWidth="1" strokeLinejoin="round">
        <path d="M6 48 Q10 32 22 34 Q26 36 27 42 Q23 38 20 40 L24 48 Z" fill="#d7263d" />
        <rect x="4" y="46" width="22" height="5" rx="2.5" fill="#fff" />
        <circle cx="27" cy="43" r="3" fill="#fff" />
      </g>
      {/* Gold dots and print speckle */}
      <circle cx="30" cy="22" r="1.4" fill="#f2c14e" />
      <circle cx="56" cy="26" r="1.4" fill="#f2c14e" />
      <circle cx="30" cy="56" r="1.4" fill="#f2c14e" />
      <g fill="#0e1a36" opacity="0.35">
        <circle cx="22" cy="12" r="0.5" />
        <circle cx="54" cy="8" r="0.5" />
        <circle cx="36" cy="32" r="0.5" />
        <circle cx="16" cy="28" r="0.5" />
        <circle cx="52" cy="56" r="0.5" />
      </g>
    </pattern>
  );
}

const frontPieces = Array.from({ length: COLS * ROWS }, (_, i) => {
  const w = FRONT.w / COLS;
  const h = FRONT.h / ROWS;
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  return {
    key: i,
    x: FRONT.x + col * w,
    y: FRONT.y + row * h,
    w: w + 0.5,
    h: h + 0.5,
    style: tearStyle(i, col < 1 ? -1 : col > 1 ? 1 : scatter(i, 7) > 0.5 ? 1 : -1),
  };
});

const sidePieces = Array.from({ length: ROWS }, (_, i) => {
  const h = FRONT.h / ROWS;
  const y0 = FRONT.y + i * h;
  const y1 = y0 + h + 0.5;
  return {
    key: i,
    points: pts([RIGHT, y0], back([RIGHT, y0], DEPTH), back([RIGHT, y1], DEPTH), [RIGHT, y1]),
    style: tearStyle(i + 20, 1),
  };
});

type ParticleKind = "star" | "confetti" | "note";

const CONFETTI_COLOURS = ["#d7263d", "#f2c14e", "#2f63b5", "#ffffff", "#f7d36b"];
const NOTES = ["♪", "♫", "♬", "♩"];

// Stars, confetti and musical notes that erupt from the open top of the box.
const particles = (
  [
    ...Array.from({ length: 16 }, () => "star"),
    ...Array.from({ length: 44 }, () => "confetti"),
    ...Array.from({ length: 12 }, () => "note"),
  ] as ParticleKind[]
).map((kind, i) => {
  const spread = kind === "note" ? 160 : 240;
  return {
    key: i,
    kind,
    note: NOTES[i % NOTES.length],
    style: {
      "--x": `${(scatter(i, 8) - 0.5) * spread * 2}px`,
      "--y": `${-(140 + scatter(i, 9) * 200)}px`,
      "--fall": `${kind === "note" ? -40 - scatter(i, 10) * 60 : 80 + scatter(i, 10) * 140}px`,
      "--rot": `${(scatter(i, 11) - 0.5) * (kind === "confetti" ? 1080 : 120)}deg`,
      "--size": `${kind === "star" ? 16 + scatter(i, 12) * 16 : kind === "note" ? 42 + scatter(i, 12) * 22 : 7 + scatter(i, 12) * 6}px`,
      "--delay": `${1150 + scatter(i, 13) * 650}ms`,
      "--dur": `${1300 + scatter(i, 14) * 700}ms`,
      "--colour": kind === "note" ? "#000" : CONFETTI_COLOURS[i % CONFETTI_COLOURS.length],
    } as CSSProperties,
  };
});

export function Present({ onOpened }: Props) {
  const [unwrapping, setUnwrapping] = useState(false);

  useEffect(() => {
    if (!unwrapping) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(onOpened, reduce ? REDUCED_MOTION_UNWRAP_MS : UNWRAP_MS);
    return () => window.clearTimeout(t);
  }, [unwrapping, onOpened]);

  return (
    <div className="present-stage">
      <button
        type="button"
        className={`present ${unwrapping ? "is-unwrapping" : ""}`}
        onClick={() => setUnwrapping(true)}
        disabled={unwrapping}
        aria-label="Unwrap the present"
      >
        <span className="present__glow" aria-hidden="true" />
        <span className="present__rays" aria-hidden="true" />
        <span className="present__burst" aria-hidden="true">
          {particles.map((p) => (
            <span key={p.key} className={`particle particle--${p.kind}`} style={p.style}>
              {p.kind === "note" ? p.note : p.kind === "star" ? (p.key % 2 ? "★" : "✦") : null}
            </span>
          ))}
        </span>

        <svg className="present__svg" viewBox="26 36 258 278" aria-hidden="true">
          <defs>
            <WrappingPaper id="paper-front" bg="#2f63b5" />
            <WrappingPaper id="paper-side" bg="#234f97" skew={SKEW_DEG} />
            <WrappingPaper id="paper-top" bg="#3a72c4" />
            <linearGradient id="inside" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff3c4" />
              <stop offset="1" stopColor="#e0a93a" />
            </linearGradient>
            <linearGradient id="inside-back" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e9b24a" />
              <stop offset="1" stopColor="#7a4a10" />
            </linearGradient>
          </defs>

          <g stroke={OUTLINE} strokeWidth="4" strokeLinejoin="round">
            {/* Golden inside, revealed as the paper tears away */}
            <rect x={FRONT.x} y={FRONT.y} width={FRONT.w} height={FRONT.h} fill="url(#inside)" />
            <polygon points={SIDE} fill="#d89a2c" />
            <g stroke="none">
              <polygon points={INSIDE_BACK} fill="url(#inside-back)" />
              <polygon points={INSIDE_LEFT} fill="#9c6418" />
            </g>
            <polygon points={OPENING} fill="none" />

            {/* Wrapping paper */}
            <g stroke="none">
              {frontPieces.map((p) => (
                <rect key={p.key} className="present__piece" x={p.x} y={p.y} width={p.w} height={p.h} fill="url(#paper-front)" style={p.style} />
              ))}
              {sidePieces.map((p) => (
                <polygon key={p.key} className="present__piece" points={p.points} fill="url(#paper-side)" style={p.style} />
              ))}
            </g>

            {/* Body ribbons and outline */}
            <g className="present__body-wrap">
              <rect x={RIBBON_X} y={FRONT.y} width={RIBBON} height={FRONT.h} fill={GOLD} />
              <polygon points={SIDE_RIBBON} fill={GOLD_SHADE} />
              <rect x={FRONT.x} y={FRONT.y} width={FRONT.w} height={FRONT.h} fill="none" />
              <polygon points={SIDE} fill="none" />
            </g>

            {/* Lid */}
            <g className="present__lid">
              <polygon points={LID_TOP} fill="url(#paper-top)" />
              <rect x={LX0} y={LY0} width={LX1 - LX0} height={LID.height} fill="url(#paper-front)" />
              <polygon points={LID_SIDE} fill="url(#paper-side)" />

              <rect x={RIBBON_X} y={LY0} width={RIBBON} height={LID.height} fill={GOLD} />
              <polygon points={LID_SIDE_RIBBON} fill={GOLD_SHADE} />
              <polygon points={TOP_RIBBON_A} fill={GOLD_LIGHT} />
              <polygon points={TOP_RIBBON_B} fill={GOLD_LIGHT} />

              <g className="present__bow">
                {[-1, 1].map((dir) => {
                  const cx = KNOT_X + dir * 22;
                  const cy = KNOT_Y - 34;
                  const rotate = `rotate(${dir * 30} ${cx} ${cy})`;
                  return (
                    <g key={dir} fill="none">
                      <ellipse cx={cx} cy={cy} rx="15" ry="31" transform={rotate} stroke={OUTLINE} strokeWidth="17" />
                      <ellipse cx={cx} cy={cy} rx="15" ry="31" transform={rotate} stroke={GOLD} strokeWidth="9" />
                    </g>
                  );
                })}
                <circle cx={KNOT_X} cy={KNOT_Y - 2} r="12" fill={GOLD} />
                <path
                  d={`M${KNOT_X - 7} ${KNOT_Y - 7} Q${KNOT_X - 2} ${KNOT_Y - 11} ${KNOT_X + 3} ${KNOT_Y - 9}`}
                  fill="none"
                  stroke="#fff3c4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </g>
        </svg>

        <span className="present__tag" aria-hidden="true">
          <span className="present__tag-card">
            <span>Tap to</span>
            <strong>unwrap!</strong>
          </span>
        </span>
      </button>
    </div>
  );
}
