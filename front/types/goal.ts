// same shape as the goal from the backend (GET /api/goals)
export type Goal = {
  _id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  deadline?: string;
  createdAt: string;
};

// same shape as the deposit from the backend (GET /api/deposits)
export type Deposit = {
  _id: string;
  amount: number;
  note?: string;
  goalId: string;
  createdAt: string;
};

// one bar in the chart
export type MonthlyDeposit = {
  month: string;
  amount: number;
};
