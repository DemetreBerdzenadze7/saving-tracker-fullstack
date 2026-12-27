import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import { describe, expect, it, vi } from "vitest";
import DeleteGoalModal from "@/components/goals/DeleteGoalModal";
import EditGoalModal from "@/components/goals/EditGoalModal";
import NewGoalModal from "@/components/goals/NewGoalModal";
import {
  API,
  authHeaders,
  createApiError,
  createGoal,
  router,
} from "../helpers";

const clickButton = (name: string) =>
  userEvent.click(screen.getByRole("button", { name }));

describe("NewGoalModal", () => {
  const submit = async () => {
    const onClose = vi.fn();
    render(<NewGoalModal onClose={onClose} />);
    await userEvent.type(screen.getByLabelText("Goal name"), "Bike");
    await userEvent.type(screen.getByLabelText("Target amount"), "499.99");
    await userEvent.type(
      screen.getByLabelText("Deadline (optional)"),
      "2027-06-01",
    );
    await clickButton("Create goal");

    return onClose;
  };

  it("creates the goal, refreshes the page and closes", async () => {
    const post = vi.spyOn(axios, "post").mockResolvedValue({});
    const onClose = await submit();

    expect(post).toHaveBeenCalledWith(
      `${API}/goals`,
      { name: "Bike", targetAmount: "499.99", deadline: "2027-06-01" },
      authHeaders,
    );
    expect(router.refresh).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("stays open and shows the backend error", async () => {
    vi.spyOn(axios, "post").mockRejectedValue(
      createApiError(400, "Target amount must be at least 1!"),
    );
    const onClose = await submit();

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Target amount must be at least 1!",
    );
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Create goal" })).toBeEnabled();
  });

  it("closes with Cancel without saving", async () => {
    const post = vi.spyOn(axios, "post");
    const onClose = vi.fn();
    render(<NewGoalModal onClose={onClose} />);

    await clickButton("Cancel");

    expect(onClose).toHaveBeenCalledOnce();
    expect(post).not.toHaveBeenCalled();
  });
});

describe("EditGoalModal", () => {
  it("starts with the goal's current values", () => {
    render(<EditGoalModal goal={createGoal()} onClose={vi.fn()} />);

    expect(screen.getByLabelText("Goal name")).toHaveValue("Bike");
    expect(screen.getByLabelText("Target amount")).toHaveValue(1000);
    expect(screen.getByLabelText("Deadline (optional)")).toHaveValue(
      "2027-06-01",
    );
  });

  it("saves the changes, refreshes the page and closes", async () => {
    const patch = vi.spyOn(axios, "patch").mockResolvedValue({});
    const onClose = vi.fn();
    render(<EditGoalModal goal={createGoal()} onClose={onClose} />);

    const nameInput = screen.getByLabelText("Goal name");
    await userEvent.clear(nameInput);
    await userEvent.type(nameInput, "Road bike");
    await userEvent.clear(screen.getByLabelText("Deadline (optional)"));
    await clickButton("Save changes");

    expect(patch).toHaveBeenCalledWith(
      `${API}/goals/goal-1`,
      { name: "Road bike", targetAmount: "1000", deadline: "" },
      authHeaders,
    );
    expect(router.refresh).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("stays open and shows the backend error", async () => {
    vi.spyOn(axios, "patch").mockRejectedValue(
      createApiError(404, "Goal not found!"),
    );
    const onClose = vi.fn();
    render(<EditGoalModal goal={createGoal()} onClose={onClose} />);

    await clickButton("Save changes");

    expect(screen.getByRole("alert")).toHaveTextContent("Goal not found!");
    expect(onClose).not.toHaveBeenCalled();
  });
});

describe("DeleteGoalModal", () => {
  it("deletes the goal and goes to the home page", async () => {
    const deleteRequest = vi.spyOn(axios, "delete").mockResolvedValue({});
    const onClose = vi.fn();
    render(<DeleteGoalModal goal={createGoal()} onClose={onClose} />);
    expect(screen.getByText(/delete "Bike"\?/)).toBeVisible();

    await clickButton("Delete goal");

    expect(deleteRequest).toHaveBeenCalledWith(
      `${API}/goals/goal-1`,
      authHeaders,
    );
    expect(router.replace).toHaveBeenCalledWith("/");
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("does not leave the page when deleting fails", async () => {
    vi.spyOn(axios, "delete").mockRejectedValue(createApiError(500));
    render(<DeleteGoalModal goal={createGoal()} onClose={vi.fn()} />);

    await clickButton("Delete goal");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Something went wrong, please try again!",
    );
    expect(router.replace).not.toHaveBeenCalled();
  });
});
