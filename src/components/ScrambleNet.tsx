import type { CubeState, Face } from "@/lib/cube";
import { NET_COLS, NET_ROWS, netStickers } from "@/lib/net";

// Match --color-cube-* in globals.css.
const COLORS: Record<Face, string> = {
  U: "#f3ec18",
  D: "#efece4",
  F: "#22cf4b",
  B: "#1e6fe0",
  R: "#ff7612",
  L: "#d6122d",
};

/** Sticker size within its 1×1 cell, and the extra space between faces. */
const TILE = 0.9;
const FACE_GAP = 0.25;

/** Where a sticker's cell starts, counting the gaps between faces before it. */
const at = (n: number) => n + Math.floor(n / 3) * FACE_GAP;

/** A scrambled cube as a flat net (U on top, L F R B across, D below). */
export default function ScrambleNet({ state, label }: { state: CubeState; label: string }) {
  const width = at(NET_COLS - 1) + 1;
  const height = at(NET_ROWS - 1) + 1;
  return (
    <svg
      viewBox={`${-FACE_GAP} ${-FACE_GAP} ${width + 2 * FACE_GAP} ${height + 2 * FACE_GAP}`}
      role="img"
      aria-label={label}
      className="mx-auto block w-full max-w-sm"
    >
      {netStickers(state).map((s) => (
        <rect
          key={`${s.col},${s.row}`}
          x={at(s.col) + (1 - TILE) / 2}
          y={at(s.row) + (1 - TILE) / 2}
          width={TILE}
          height={TILE}
          rx={0.12}
          fill={COLORS[s.color]}
          stroke="#2a2723"
          strokeOpacity={0.35}
          strokeWidth={0.04}
        />
      ))}
    </svg>
  );
}
