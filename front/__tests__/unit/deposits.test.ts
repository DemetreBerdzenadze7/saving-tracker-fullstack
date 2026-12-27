import { beforeEach, describe, expect, it, vi } from "vitest";
import { getMonthlyDeposits } from "@/lib/deposits";
import { createDeposit } from "../helpers";

describe("getMonthlyDeposits", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime("2026-03-15T12:00:00.000Z");
  });

  it("returns the last 12 months, the current one is last", () => {
    const months = getMonthlyDeposits([]).map(({ month }) => month);

    expect(months.join(" ")).toBe(
      "Apr May Jun Jul Aug Sep Oct Nov Dec Jan Feb Mar",
    );
  });

  it("adds up deposits from the same month", () => {
    const result = getMonthlyDeposits([
      createDeposit({ amount: 100, createdAt: "2026-03-05T12:00:00.000Z" }),
      createDeposit({ amount: 50.5, createdAt: "2026-03-10T12:00:00.000Z" }),
      createDeposit({ amount: 70, createdAt: "2025-12-10T12:00:00.000Z" }),
    ]);

    expect(result[11]).toEqual({ month: "Mar", amount: 150.5 });
    expect(result[8]).toEqual({ month: "Dec", amount: 70 });
    expect(result[10].amount).toBe(0);
  });

  it("ignores the same month of the previous year", () => {
    const result = getMonthlyDeposits([
      createDeposit({ createdAt: "2025-03-10T12:00:00.000Z" }),
    ]);

    expect(result.every(({ amount }) => amount === 0)).toBe(true);
  });
});
