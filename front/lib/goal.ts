import type { Goal } from "@/types/goal";

// saved 1900 of 2499 -> 76, never more than 100
export const getGoalPercent = (goal: Goal) =>
  Math.min(Math.round((goal.savedAmount / goal.targetAmount) * 100), 100);
