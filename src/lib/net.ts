// The cube as a flat net, for drawing a scramble.

import { FACES, type CubeState, type Face } from "./cube";

/**
 * Where each face sits in the net, in face-sized cells: the usual cross with
 * U on top, L F R B in a row, and D at the bottom.
 * Each face's stickers are stored as seen looking at it, with U on top for the
 * side faces, F at the bottom of U and F at the top of D, so they drop into
 * this layout in order.
 */
const FACE_CELLS: Record<Face, { col: number; row: number }> = {
  U: { col: 1, row: 0 },
  L: { col: 0, row: 1 },
  F: { col: 1, row: 1 },
  R: { col: 2, row: 1 },
  B: { col: 3, row: 1 },
  D: { col: 1, row: 2 },
};

/** The net is this many stickers wide and tall. */
export const NET_COLS = 12;
export const NET_ROWS = 9;

export type NetSticker = {
  /** Which face of the net it is on (for grouping), and its color. */
  face: Face;
  color: Face;
  /** Position in stickers from the net's top left. */
  col: number;
  row: number;
};

/** All 54 stickers of `state`, placed on the net. */
export function netStickers(state: CubeState): NetSticker[] {
  return FACES.flatMap((face, f) => {
    const cell = FACE_CELLS[face];
    return Array.from({ length: 9 }, (_, i) => ({
      face,
      color: state[f * 9 + i],
      col: cell.col * 3 + (i % 3),
      row: cell.row * 3 + Math.floor(i / 3),
    }));
  });
}
