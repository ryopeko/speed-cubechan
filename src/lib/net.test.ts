import { describe, expect, it } from "vitest";
import { NET_COLS, NET_ROWS, netStickers } from "./net";
import { scrambledState } from "./scramble";

/** The net as text rows, "." where there is no sticker. */
function draw(state: Parameters<typeof netStickers>[0]): string[] {
  const rows = Array.from({ length: NET_ROWS }, () => Array<string>(NET_COLS).fill("."));
  for (const s of netStickers(state)) {
    expect(rows[s.row][s.col]).toBe(".");
    rows[s.row][s.col] = s.color;
  }
  return rows.map((r) => r.join(""));
}

describe("netStickers", () => {
  it("lays the faces out as a cross, each once", () => {
    // Before any move: white (D) on top, green in front, red (L) on the right.
    expect(draw(scrambledState(""))).toEqual([
      "...DDD......",
      "...DDD......",
      "...DDD......",
      "RRRFFFLLLBBB",
      "RRRFFFLLLBBB",
      "RRRFFFLLLBBB",
      "...UUU......",
      "...UUU......",
      "...UUU......",
    ]);
  });

  it("joins neighboring faces along their shared edges", () => {
    // R moves the right column of F up to U, of U to B (on its left side),
    // of B down to D, and of D up to F, so each is seen right next to its neighbor.
    expect(draw(scrambledState("R"))).toEqual([
      "...DDF......",
      "...DDF......",
      "...DDF......",
      "RRRFFULLLDBB",
      "RRRFFULLLDBB",
      "RRRFFULLLDBB",
      "...UUB......",
      "...UUB......",
      "...UUB......",
    ]);
  });
});
