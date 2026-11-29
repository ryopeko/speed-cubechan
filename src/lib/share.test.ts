import { describe, expect, it } from "vitest";
import { patternShareText, postText, xPostUrl } from "./share";

describe("postText", () => {
  it("puts the hashtags of the language on a line after the text", () => {
    expect(postText("ja", "OLL 1 | スピードキュービちゃん")).toBe(
      "OLL 1 | スピードキュービちゃん\n#スピードキューブ #キューブ #ルービックキューブ",
    );
    expect(postText("en", "OLL 1 | Speed Cube-chan")).toBe("OLL 1 | Speed Cube-chan\n#speedcubing #cubing #rubikscube");
  });
});

describe("xPostUrl", () => {
  it("encodes the text with the hashtags and the link", () => {
    const url = new URL(xPostUrl("ja", "A & B", "https://speed-cubechan.com/ja/patterns/oll-1/"));
    expect(url.origin + url.pathname).toBe("https://x.com/intent/post");
    expect(url.searchParams.get("text")).toBe("A & B\n#スピードキューブ #キューブ #ルービックキューブ");
    expect(url.searchParams.get("url")).toBe("https://speed-cubechan.com/ja/patterns/oll-1/");
  });
});

describe("patternShareText", () => {
  it("says the pattern is being practiced", () => {
    expect(patternShareText("ja", "OLL 1", "practicing")).toBe("OLL 1 練習中 | スピードキュービちゃん");
    expect(patternShareText("en", "OLL 1", "practicing")).toBe("Practicing OLL 1 | Speed Cube-chan");
  });

  it("says the pattern is learned", () => {
    expect(patternShareText("ja", "OLL 1", "learned")).toBe("OLL 1 覚えた！ | スピードキュービちゃん");
    expect(patternShareText("en", "OLL 1", "learned")).toBe("Learned OLL 1! | Speed Cube-chan");
  });

  it("is the page title for a pattern not started", () => {
    expect(patternShareText("ja", "OLL 1", "none")).toBe("OLL 1 | スピードキュービちゃん");
    expect(patternShareText("en", "OLL 1", "none")).toBe("OLL 1 | Speed Cube-chan");
  });
});
