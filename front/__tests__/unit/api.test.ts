import axios from "axios";
import { getServerSession } from "next-auth";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getGoal, getGoalDeposits, getGoals } from "@/lib/api";
import {
  API,
  authHeaders,
  createApiError,
  createDeposit,
  createGoal,
} from "../helpers";

vi.mock("next-auth", () => ({ getServerSession: vi.fn() }));

describe("api", () => {
  beforeEach(() => {
    vi.mocked(getServerSession).mockResolvedValue({
      accessToken: "test-token",
    });
  });

  it("gets goals with the user's token", async () => {
    const goals = [createGoal()];
    const get = vi.spyOn(axios, "get").mockResolvedValue({ data: goals });

    expect(await getGoals()).toEqual(goals);
    expect(get).toHaveBeenCalledWith(`${API}/goals`, authHeaders);
  });

  it("gets one goal and its deposits", async () => {
    const get = vi.spyOn(axios, "get");
    get.mockResolvedValueOnce({ data: createGoal() });
    get.mockResolvedValueOnce({ data: [createDeposit()] });

    expect(await getGoal("goal-1")).toEqual(createGoal());
    expect(await getGoalDeposits("goal-1")).toEqual([createDeposit()]);
    expect(get).toHaveBeenNthCalledWith(1, `${API}/goals/goal-1`, authHeaders);
    expect(get).toHaveBeenNthCalledWith(
      2,
      `${API}/deposits/goal-1`,
      authHeaders,
    );
  });

  it("sends the user to sign in when there is no session", async () => {
    vi.mocked(getServerSession).mockResolvedValue(null);
    const get = vi.spyOn(axios, "get");

    await expect(getGoals()).rejects.toThrow("redirect /sign-in");
    await expect(getGoal("goal-1")).rejects.toThrow("redirect /sign-in");
    await expect(getGoalDeposits("goal-1")).rejects.toThrow(
      "redirect /sign-in",
    );
    expect(get).not.toHaveBeenCalled();
  });

  it.each([404, 400])("shows the not found page for %i", async (status) => {
    vi.spyOn(axios, "get").mockRejectedValue(createApiError(status));

    await expect(getGoal("wrong")).rejects.toThrow("not found");
  });

  it("does not hide other errors", async () => {
    vi.spyOn(axios, "get").mockRejectedValue(createApiError(500));

    await expect(getGoal("goal-1")).rejects.toThrow("Request failed");
  });
});
