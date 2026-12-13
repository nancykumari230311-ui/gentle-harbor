import { describe, expect, it } from "vitest";
import { STRUGGLES } from "@/data/cards";

describe("action cards", () => {
  it("shows exactly 2 cards for each of the 4 struggles", () => {
    expect(STRUGGLES).toHaveLength(4);
    for (const s of STRUGGLES) expect(s.cards, s.name).toHaveLength(2);
  });

  it("keeps every card to 4 lines at most", () => {
    for (const s of STRUGGLES) {
      for (const c of s.cards) expect(c.lines.length, c.id).toBeLessThanOrEqual(4);
    }
  });

  it("keeps every line to 8 words at most", () => {
    for (const s of STRUGGLES) {
      for (const c of s.cards) {
        for (const line of c.lines) {
          expect(line.trim().split(/\s+/).length, line).toBeLessThanOrEqual(8);
        }
      }
    }
  });
});
