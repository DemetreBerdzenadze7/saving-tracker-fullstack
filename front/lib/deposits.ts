import type { Deposit, MonthlyDeposit } from "@/types/goal";

export const getMonthlyDeposits = (deposits: Deposit[]): MonthlyDeposit[] => {
  const result: MonthlyDeposit[] = [];
  const today = new Date();

  for (let i = 11; i >= 0; i--) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);

    const monthDeposits = deposits.filter((deposit) => {
      const createdAt = new Date(deposit.createdAt);

      return (
        createdAt.getMonth() === date.getMonth() &&
        createdAt.getFullYear() === date.getFullYear()
      );
    });

    const amount = monthDeposits.reduce(
      (sum, deposit) => sum + deposit.amount,
      0,
    );
    const month = date.toLocaleDateString("en-US", { month: "short" });

    result.push({ month, amount });
  }

  return result;
};
