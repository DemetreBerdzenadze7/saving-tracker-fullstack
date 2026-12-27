import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import GoalCard from "@/components/home/GoalCard";
import GoalsSection from "@/components/home/GoalsSection";
import HomeContent from "@/components/home/HomeContent";
import { createDeposit, createGoal } from "../helpers";

const goals = [
  createGoal({ _id: "1", name: "Car", createdAt: "2026-03-01" }),
  createGoal({
    _id: "2",
    name: "Bike",
    savedAmount: 1000,
    createdAt: "2026-02-01",
  }),
  createGoal({ _id: "3", name: "Desk", createdAt: "2026-01-01" }),
];

const getGoalNames = () =>
  screen.queryAllByRole("heading", { level: 3 }).map((h) => h.textContent);

describe("GoalCard", () => {
  it("shows goal info and links to its page", () => {
    render(<GoalCard goal={createGoal()} />);

    expect(screen.getByRole("link")).toHaveAttribute("href", "/goals/goal-1");
    expect(screen.getByRole("heading", { name: "Bike" })).toBeVisible();
    expect(screen.getByText("25%")).toBeVisible();
    expect(screen.getByText("$250 of $1,000")).toBeVisible();
    expect(screen.getByText("Due 1 Jun 2027")).toBeVisible();
    expect(screen.queryByText("COMPLETE")).not.toBeInTheDocument();
  });

  it("marks a completed goal", () => {
    render(<GoalCard goal={createGoal({ savedAmount: 1000 })} />);

    expect(screen.getByText("COMPLETE")).toBeVisible();
    expect(screen.getByText("100%")).toBeVisible();
  });

  it("works without a deadline", () => {
    render(<GoalCard goal={createGoal({ deadline: undefined })} />);

    expect(screen.getByText("No deadline")).toBeVisible();
  });
});

describe("GoalsSection", () => {
  it("shows the newest goals first", () => {
    render(<GoalsSection goals={goals} />);

    expect(getGoalNames()).toEqual(["Car", "Bike", "Desk"]);
  });

  it("filters goals", async () => {
    render(<GoalsSection goals={goals} />);

    await userEvent.click(screen.getByRole("button", { name: "Filters" }));
    await userEvent.click(screen.getByRole("button", { name: "Completed" }));
    expect(getGoalNames()).toEqual(["Bike"]);

    await userEvent.click(screen.getByRole("button", { name: "Filters" }));
    await userEvent.click(screen.getByRole("button", { name: "Not started" }));
    expect(getGoalNames()).toEqual([]);
    expect(screen.getByText("No goals match this filter")).toBeVisible();
  });

  it("sorts goals", async () => {
    render(<GoalsSection goals={goals} />);

    await userEvent.click(screen.getByRole("button", { name: "Sort by" }));
    await userEvent.click(screen.getByRole("button", { name: "Name (A-Z)" }));

    expect(getGoalNames()).toEqual(["Bike", "Car", "Desk"]);
  });
});

describe("HomeContent", () => {
  const getStat = (name: string) =>
    screen.getByRole("heading", { name }).nextElementSibling;

  it("counts the stats from goals", () => {
    render(<HomeContent goals={goals} deposits={[]} />);

    expect(getStat("Total savings")).toHaveTextContent("$1,500.00");
    expect(getStat("Active goals")).toHaveTextContent("2");
    expect(getStat("Goals completed")).toHaveTextContent("1");
  });

  it("shows this month's deposits", () => {
    const today = new Date().toISOString();
    render(
      <HomeContent
        goals={goals}
        deposits={[
          createDeposit({ _id: "1", amount: 200, createdAt: today }),
          createDeposit({ _id: "2", amount: 120, createdAt: today }),
        ]}
      />,
    );

    expect(screen.getByText("$320")).toBeVisible();
  });

  it("shows the empty state and opens the new goal modal", async () => {
    render(<HomeContent goals={[]} deposits={[]} />);

    expect(getStat("Total savings")).toHaveTextContent("$0.00");
    expect(
      screen.getByText("Your deposits will appear here each month"),
    ).toBeVisible();
    expect(screen.getByText("No goals yet")).toBeVisible();

    await userEvent.click(
      screen.getByRole("button", { name: "Create your first goal" }),
    );

    expect(screen.getByRole("dialog", { name: "New goal" })).toBeVisible();
  });
});
