import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import { describe, expect, it, vi } from "vitest";
import AddDepositForm from "@/components/details/AddDepositForm";
import DepositHistory from "@/components/details/DepositHistory";
import DetailsContent from "@/components/details/DetailsContent";
import {
  API,
  authHeaders,
  createApiError,
  createDeposit,
  createGoal,
  router,
} from "../helpers";

describe("DetailsContent", () => {
  it("shows progress and the deposit form for an active goal", () => {
    render(<DetailsContent goal={createGoal()} deposits={[]} />);

    expect(screen.getByRole("heading", { name: "Bike" })).toBeVisible();
    expect(screen.getByText("Due 1 Jun 2027")).toBeVisible();
    expect(screen.getByText("Created 15 Nov 2026")).toBeVisible();
    expect(screen.getByText("25%")).toBeVisible();
    expect(screen.getByText("$750.00 remaining")).toBeVisible();
    expect(screen.getByRole("button", { name: "Add funds" })).toBeVisible();
    expect(screen.queryByText("Goal complete!")).not.toBeInTheDocument();
  });

  it("shows the complete view without the form when the target is reached", () => {
    render(
      <DetailsContent
        goal={createGoal({ savedAmount: 1000 })}
        deposits={[createDeposit({ amount: 1000 })]}
      />,
    );

    expect(screen.getByText("Goal complete!")).toBeVisible();
    expect(screen.getByText("$1,000.00")).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "Add funds" }),
    ).not.toBeInTheDocument();
  });
});

describe("DepositHistory", () => {
  it("lists deposits", () => {
    render(
      <DepositHistory
        deposits={[
          createDeposit({ _id: "1", amount: 200 }),
          createDeposit({ _id: "2", amount: 49.5, note: undefined }),
        ]}
      />,
    );

    expect(screen.getByText("2 deposits")).toBeVisible();
    expect(screen.getByText("Monthly savings")).toBeVisible();
    expect(screen.getByText("Deposit")).toBeVisible();
    expect(screen.getByText("+$200.00")).toBeVisible();
    expect(screen.getByText("+$49.50")).toBeVisible();
  });

  it("shows a message when there are no deposits", () => {
    render(<DepositHistory deposits={[]} />);

    expect(screen.getByText("No deposits yet")).toBeVisible();
  });
});

describe("AddDepositForm", () => {
  const submit = async () => {
    render(<AddDepositForm goalId="goal-1" />);
    await userEvent.type(screen.getByLabelText("Amount"), "50.5");
    await userEvent.type(screen.getByLabelText("Note (optional)"), "Bonus");
    await userEvent.click(screen.getByRole("button", { name: "Add funds" }));
  };

  it("adds the deposit, clears the form and refreshes the page", async () => {
    const post = vi.spyOn(axios, "post").mockResolvedValue({});
    await submit();

    expect(post).toHaveBeenCalledWith(
      `${API}/deposits/goal-1`,
      { amount: "50.5", note: "Bonus" },
      authHeaders,
    );
    expect(screen.getByLabelText("Amount")).toHaveValue(null);
    expect(screen.getByLabelText("Note (optional)")).toHaveValue("");
    expect(router.refresh).toHaveBeenCalledOnce();
  });

  it("shows the backend error and keeps the values", async () => {
    vi.spyOn(axios, "post").mockRejectedValue(
      createApiError(400, "Amount must be greater than 0!"),
    );
    await submit();

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Amount must be greater than 0!",
    );
    expect(screen.getByLabelText("Amount")).toHaveValue(50.5);
    expect(router.refresh).not.toHaveBeenCalled();
  });
});
