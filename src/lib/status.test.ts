import { describe, expect, it } from "vitest";
import type { Pattern } from "@/data/patterns";
import type { Solve } from "./solves";
import { progressOf, shareText, solveSummary } from "./status";

const pattern = (id: string): Pattern => ({ id, kind: "OLL", name: id, alg: "R U R'" });

describe("progressOf", () => {
  const patterns = ["a", "b", "c", "d"].map(pattern);

  it("counts the patterns by status", () => {
    expect(progressOf(patterns, { a: "learned", b: "practicing", c: "learned" })).toEqual({
      total: 4,
      learned: 2,
      practicing: 1,
      none: 1,
    });
  });

  it("ignores marks for other patterns", () => {
    expect(progressOf(patterns, { x: "learned", y: "practicing" })).toEqual({
      total: 4,
      learned: 0,
      practicing: 0,
      none: 4,
    });
  });
});

describe("solveSummary", () => {
  const solve = (ms: number, at: number): Solve => ({ id: String(at), ms, scramble: "", at });

  it("has only the count with no solves", () => {
    expect(solveSummary([])).toEqual({ count: 0 });
  });

  it("summarizes the solves", () => {
    const solves = [12000, 10000, 11000, 15000, 9000].map((ms, i) => solve(ms, 100 + i));
    expect(solveSummary(solves)).toEqual({ count: 5, best: 9000, ao5: 11000, ao12: undefined, lastAt: 104 });
  });
});

describe("shareText", () => {
  const oll = { total: 57, learned: 12, practicing: 3, none: 42 };
  const pll = { total: 21, learned: 5, practicing: 0, none: 16 };

  it("lists the learned patterns and every solve time there is", () => {
    const summary = { count: 12, best: 25310, ao5: 28400, ao12: 30129, lastAt: 1 };
    expect(shareText("ja", oll, pll, summary)).toBe(
      "スピードキュービちゃんのマイステータス\n覚えた: OLL 12/57・PLL 5/21\nベスト 25.31・ao5 28.40・ao12 30.12",
    );
    expect(shareText("en", oll, pll, summary)).toBe(
      "My status on Speed Cube-chan\nLearned: OLL 12/57 · PLL 5/21\nBest 25.31 · ao5 28.40 · ao12 30.12",
    );
  });

  it("leaves out the averages there are not enough solves for", () => {
    expect(shareText("en", oll, pll, { count: 1, best: 9870, lastAt: 1 })).toBe(
      "My status on Speed Cube-chan\nLearned: OLL 12/57 · PLL 5/21\nBest 9.87",
    );
  });

  it("has no line of times with no solves", () => {
    expect(shareText("en", oll, pll, { count: 0 })).toBe("My status on Speed Cube-chan\nLearned: OLL 12/57 · PLL 5/21");
  });
});
