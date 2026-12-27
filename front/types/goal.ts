export type Goal = {
  _id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  deadline?: string;
  createdAt: string;
};

export type Deposit = {
  _id: string;
  amount: number;
  note?: string;
  goalId: string;
  createdAt: string;
};

export type MonthlyDeposit = {
  month: string;
  amount: number;
};

export type GoalFormData = {
  name: string;
  targetAmount: string;
  deadline: string;
};
