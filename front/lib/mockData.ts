import type { Goal, MonthlyDeposit } from "@/types/goal";

// fake data from the design, replace it with the data from the backend
export const mockStats = {
  totalSavings: 11249,
  activeGoals: 7,
  completedGoals: 2,
};

export const mockDeposits: MonthlyDeposit[] = [
  { month: "Apr", amount: 0 },
  { month: "May", amount: 0 },
  { month: "Jun", amount: 500 },
  { month: "Jul", amount: 400 },
  { month: "Aug", amount: 400 },
  { month: "Sep", amount: 1150 },
  { month: "Oct", amount: 1149 },
  { month: "Nov", amount: 1550 },
  { month: "Dec", amount: 2350 },
  { month: "Jan", amount: 1025 },
  { month: "Feb", amount: 1550 },
  { month: "Mar", amount: 1550 },
];

export const mockGoals: Goal[] = [
  { _id: "1", name: "MacBook Pro M4", targetAmount: 2499, savedAmount: 1900, deadline: "2026-06-01" },
  { _id: "2", name: "React Conf Trip", targetAmount: 1800, savedAmount: 1299, deadline: "2026-05-15" },
  { _id: "3", name: "Anniversary Trip to Italy", targetAmount: 4000, savedAmount: 2400, deadline: "2026-09-15" },
  { _id: "4", name: "Mechanical Keyboard", targetAmount: 350, savedAmount: 350, deadline: "2026-03-15" },
  { _id: "5", name: "Emergency Fund", targetAmount: 5000, savedAmount: 4000 },
  { _id: "6", name: "New Road Bike", targetAmount: 1500, savedAmount: 850, deadline: "2026-05-01" },
  { _id: "7", name: "Ergonomic Chair", targetAmount: 1200, savedAmount: 0, deadline: "2026-08-01" },
  { _id: "8", name: "4K Monitor Upgrade", targetAmount: 600, savedAmount: 450, deadline: "2026-04-30" },
];
