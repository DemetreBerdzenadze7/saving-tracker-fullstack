import type { Goal } from "@/types/goal";

export const getGoalPercent = (goal: Goal) =>
  Math.min(Math.round((goal.savedAmount / goal.targetAmount) * 100), 100);

export const FILTER_OPTIONS = [
  { value: "all", label: "All goals" },
  { value: "active", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "not-started", label: "Not started" },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "deadline", label: "Closest deadline" },
  { value: "progress-high", label: "Highest progress" },
  { value: "progress-low", label: "Lowest progress" },
  { value: "name", label: "Name (A-Z)" },
];

const getTime = (value?: string) =>
  value ? new Date(value).getTime() : Infinity;

export const filterGoals = (goals: Goal[], filter: string) =>
  goals.filter((goal) => {
    const isCompleted = goal.savedAmount >= goal.targetAmount;

    if (filter === "completed") return isCompleted;
    if (filter === "not-started") return goal.savedAmount === 0;
    if (filter === "active") return goal.savedAmount > 0 && !isCompleted;

    return true;
  });

export const sortGoals = (goals: Goal[], sort: string) =>
  [...goals].sort((a, b) => {
    if (sort === "oldest") return getTime(a.createdAt) - getTime(b.createdAt);
    if (sort === "progress-high") return getGoalPercent(b) - getGoalPercent(a);
    if (sort === "progress-low") return getGoalPercent(a) - getGoalPercent(b);
    if (sort === "name") return a.name.localeCompare(b.name);

    if (sort === "deadline") {
      if (!a.deadline && !b.deadline) return 0;
      return getTime(a.deadline) - getTime(b.deadline);
    }

    return getTime(b.createdAt) - getTime(a.createdAt);
  });
