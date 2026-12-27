import { describe, expect, it } from "vitest";
import { formatDate, formatMoney } from "@/lib/format";

describe("formatMoney", () => {
  it("adds the dollar sign and thousands separators", () => {
    expect(formatMoney(1250000)).toBe("$1,250,000");
  });

  it("shows cents when decimals is 2", () => {
    expect(formatMoney(0, 2)).toBe("$0.00");
    expect(formatMoney(2499.5, 2)).toBe("$2,499.50");
  });
});

describe("formatDate", () => {
  it("shows day, month and year", () => {
    expect(formatDate("2026-06-01")).toBe("1 Jun 2026");
  });

  it("does not move to another day because of the time zone", () => {
    expect(formatDate("2026-12-31T00:00:00.000Z")).toBe("31 Dec 2026");
    expect(formatDate("2026-12-31T23:59:00.000Z")).toBe("31 Dec 2026");
  });
});
