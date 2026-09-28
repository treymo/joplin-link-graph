import { describe, expect, it } from "vitest";
import { wrapTitle } from "./wrap-title.js";

const tenPixelsPerCharacter = (text: string) => text.length * 10;

describe("wrapTitle", () => {
  it("breaks before the word that would pass the maximum width", () => {
    expect(wrapTitle("alpha beta gamma", 100, tenPixelsPerCharacter)).toEqual(
      ["alpha beta", "gamma"]
    );
  });

  it("keeps a line that exactly fills the maximum width", () => {
    expect(wrapTitle("alpha beta", 100, tenPixelsPerCharacter)).toEqual([
      "alpha beta",
    ]);
  });

  it("keeps the title on one line when the maximum width is 0", () => {
    expect(wrapTitle("alpha beta gamma", 0, tenPixelsPerCharacter)).toEqual([
      "alpha beta gamma",
    ]);
  });

  it("keeps the title on one line when the maximum width is missing", () => {
    expect(
      wrapTitle("alpha beta gamma", undefined, tenPixelsPerCharacter)
    ).toEqual(["alpha beta gamma"]);
  });

  it("returns one empty line for an empty or missing title", () => {
    expect(wrapTitle("", 100, tenPixelsPerCharacter)).toEqual([""]);
    expect(wrapTitle(undefined, 100, tenPixelsPerCharacter)).toEqual([""]);
  });

  it("returns one empty line for a whitespace-only title", () => {
    expect(wrapTitle("   ", 100, tenPixelsPerCharacter)).toEqual([""]);
  });

  it("puts a word wider than the maximum width on a line of its own", () => {
    expect(
      wrapTitle("short supercalifragilistic x", 50, tenPixelsPerCharacter)
    ).toEqual(["short", "supercalifragilistic", "x"]);
  });

  it("drops leading whitespace and joins words with single spaces", () => {
    expect(
      wrapTitle("  alpha\tbeta\n  gamma", 100, tenPixelsPerCharacter)
    ).toEqual(["alpha beta", "gamma"]);
  });

  it("drops trailing whitespace", () => {
    expect(wrapTitle("alpha beta  ", 200, tenPixelsPerCharacter)).toEqual([
      "alpha beta",
    ]);
  });
});
