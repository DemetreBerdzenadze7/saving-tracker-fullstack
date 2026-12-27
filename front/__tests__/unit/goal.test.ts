import { describe, expect, it } from "vitest";
import { filterGoals, getGoalPercent, sortGoals } from "@/lib/goal";
import { createGoal } from "../helpers";

const goals = [
  createGoal({
    _id: "1",
    name: "Car",
    savedAmount: 500,
    deadline: undefined,
    createdAt: "2026-02-01",
  }),
  createGoal({
    _id: "2",
    name: "Bike",
    savedAmount: 1000,
    deadline: "2027-05-01",
    createdAt: "2026-03-01",
  }),
  createGoal({
    _id: "3",
    name: "Desk",
    savedAmount: 0,
    deadline: "2027-01-01",
    createdAt: "2026-01-01",
  }),
];

const filterNames = (filter: string) =>
  filterGoals(goals, filter).map((goal) => goal.name);

const sortNames = (sort: string) =>
  sortGoals(goals, sort).map((goal) => goal.name);

describe("getGoalPercent", () => {
  it("counts the saved percent", () => {
    expect(getGoalPercent(createGoal({ savedAmount: 250 }))).toBe(25);
    expect(getGoalPercent(createGoal({ savedAmount: 0 }))).toBe(0);
  });

  it("shows 100 only when the goal is complete", () => {
    expect(getGoalPercent(createGoal({ savedAmount: 996 }))).toBe(99);
    expect(getGoalPercent(createGoal({ savedAmount: 1000 }))).toBe(100);
  });

  it("keeps whole percents exact", () => {
    expect(
      getGoalPercent(createGoal({ savedAmount: 57, targetAmount: 100 })),
    ).toBe(57);
  });

  it("is never more than 100", () => {
    expect(getGoalPercent(createGoal({ savedAmount: 1500 }))).toBe(100);
  });
});

describe("filterGoals", () => {
  it("returns every goal for all", () => {
    expect(filterNames("all")).toEqual(["Car", "Bike", "Desk"]);
  });

  it("returns only matching goals", () => {
    expect(filterNames("active")).toEqual(["Car"]);
    expect(filterNames("completed")).toEqual(["Bike"]);
    expect(filterNames("not-started")).toEqual(["Desk"]);
  });
});

describe("sortGoals", () => {
  it("sorts by created date", () => {
    expect(sortNames("newest")).toEqual(["Bike", "Car", "Desk"]);
    expect(sortNames("oldest")).toEqual(["Desk", "Car", "Bike"]);
  });

  it("sorts by deadline and puts goals without a deadline last", () => {
    expect(sortNames("deadline")).toEqual(["Desk", "Bike", "Car"]);
  });

  it("sorts by progress", () => {
    expect(sortNames("progress-high")).toEqual(["Bike", "Car", "Desk"]);
    expect(sortNames("progress-low")).toEqual(["Desk", "Car", "Bike"]);
  });

  it("sorts by name", () => {
    expect(sortNames("name")).toEqual(["Bike", "Car", "Desk"]);
  });

  it("does not change the original array", () => {
    sortGoals(goals, "name");

    expect(goals.map((goal) => goal.name)).toEqual(["Car", "Bike", "Desk"]);
  });
});
