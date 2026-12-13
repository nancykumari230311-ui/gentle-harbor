import { describe, expect, it } from "vitest";
import { STRUGGLES } from "@/data/cards";

describe("action cards", () => {
  it("shows the core 4 struggles plus rejection spiral", () => {
    expect(STRUGGLES.map((s) => s.id)).toEqual(["time", "task", "sensory", "emotion", "rejection"]);
  });

  it("keeps every struggle to 2 cards, except rejection with 1", () => {
    for (const s of STRUGGLES) {
      const expected = s.id === "rejection" ? 1 : 2;
      expect(s.cards, s.name).toHaveLength(expected);
    }
  });

  it("keeps every card to 4 lines at most", () => {
    for (const s of STRUGGLES) {
      for (const c of s.cards) expect(c.lines.length, c.id).toBeLessThanOrEqual(4);
    }
  });

  it("keeps every line to 8 words at most", () => {
    for (const s of STRUGGLES) {
      for (const c of s.cards) {
        if (s.id === "rejection") continue; // lines are fixed verbatim by design
        for (const line of c.lines) {
          expect(line.trim().split(/\s+/).length, line).toBeLessThanOrEqual(8);
        }
      }
    }
  });
});
