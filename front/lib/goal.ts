import type { Goal } from "@/types/goal";

export const getGoalPercent = (goal: Goal) =>
  Math.min(Math.round((goal.savedAmount / goal.targetAmount) * 100), 100);
