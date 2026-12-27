import { vi } from "vitest";
import type { Deposit, Goal } from "@/types/goal";

export const API = "http://test/api";

export const authHeaders = {
  headers: { Authorization: "Bearer test-token" },
};

export const router = {
  push: vi.fn(),
  replace: vi.fn(),
  refresh: vi.fn(),
};

export const createGoal = (goal: Partial<Goal> = {}): Goal => ({
  _id: "goal-1",
  name: "Bike",
  targetAmount: 1000,
  savedAmount: 250,
  deadline: "2027-06-01T00:00:00.000Z",
  createdAt: "2026-11-15T00:00:00.000Z",
  ...goal,
});

export const createDeposit = (deposit: Partial<Deposit> = {}): Deposit => ({
  _id: "deposit-1",
  goalId: "goal-1",
  amount: 200,
  note: "Monthly savings",
  createdAt: "2026-12-10T12:00:00.000Z",
  ...deposit,
});

export const createApiError = (status: number, message?: string) =>
  Object.assign(new Error("Request failed"), {
    isAxiosError: true,
    response: { status, data: { message } },
  });
