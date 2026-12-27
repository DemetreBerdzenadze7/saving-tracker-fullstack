import type { Deposit, Goal } from "@/types/goal";

// fake data from the design for the details page, replace it with the data from the backend
export const mockGoal: Goal = {
  _id: "1",
  name: "MacBook Pro M4",
  targetAmount: 2499,
  savedAmount: 1900,
  deadline: "2026-06-01",
  createdAt: "2025-11-15",
};

export const mockGoalDeposits: Deposit[] = [
  { _id: "1", goalId: "1", amount: 200, note: "Monthly savings", createdAt: "2026-03-01" },
  { _id: "2", goalId: "1", amount: 250, note: "Bonus from client work", createdAt: "2026-02-20" },
  { _id: "3", goalId: "1", amount: 200, note: "Monthly savings", createdAt: "2026-02-01" },
  { _id: "4", goalId: "1", amount: 200, note: "Monthly savings", createdAt: "2026-01-01" },
  { _id: "5", goalId: "1", amount: 350, note: "Sold old monitor", createdAt: "2025-12-18" },
  { _id: "6", goalId: "1", amount: 200, note: "Monthly savings", createdAt: "2025-12-01" },
  { _id: "7", goalId: "1", amount: 500, note: "Starting fund from freelance project", createdAt: "2025-11-15" },
];
