import { getMonthlyDeposits } from "@/lib/deposits";
import type { Deposit, Goal } from "@/types/goal";
import GoalsSection from "./GoalsSection";
import MonthlyDeposits from "./MonthlyDeposits";
import StatCards from "./StatCards";

type HomeContentProps = {
  goals: Goal[];
  deposits: Deposit[];
};

export default function HomeContent({ goals, deposits }: HomeContentProps) {
  const completedGoals = goals.filter(
    (goal) => goal.savedAmount >= goal.targetAmount,
  ).length;

  const totalSavings = goals.reduce((sum, goal) => sum + goal.savedAmount, 0);

  const activeGoals = goals.filter(
    (goal) => goal.savedAmount < goal.targetAmount,
  ).length;

  return (
    <main className="mx-auto flex w-full max-w-360 flex-col gap-8 px-4 py-8 tablet:px-6 tablet:py-12 xl:px-20">
      <h1 className="sr-only">Savings overview</h1>

      <div className="flex flex-col gap-4 tablet:gap-6">
        <StatCards
          completedGoals={completedGoals}
          totalSavings={totalSavings}
          activeGoals={activeGoals}
        />
        <MonthlyDeposits deposits={getMonthlyDeposits(deposits)} />
      </div>

      <GoalsSection goals={goals} />
    </main>
  );
}
