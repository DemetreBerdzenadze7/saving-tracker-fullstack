import type { Deposit, Goal } from "@/types/goal";
import AddDepositForm from "./AddDepositForm";
import DepositHistory from "./DepositHistory";
import GoalComplete from "./GoalComplete";
import GoalHeader from "./GoalHeader";
import GoalProgress from "./GoalProgress";

type DetailsContentProps = {
  goal: Goal;
  deposits: Deposit[];
};

export default function DetailsContent({
  goal,
  deposits,
}: DetailsContentProps) {
  const isComplete = goal.savedAmount >= goal.targetAmount;

  return (
    <main className="mx-auto flex w-full max-w-360 flex-col gap-8 px-4 py-8 tablet:px-6 tablet:py-10 desktop:py-12 xl:px-20">
      <GoalHeader goal={goal} />

      <div className="grid gap-8 tablet:gap-12 desktop:grid-cols-[839fr_393fr] desktop:items-start">
        {isComplete ? (
          <GoalComplete goal={goal} depositCount={deposits.length} />
        ) : (
          <div className="flex min-w-0 flex-col gap-6">
            <GoalProgress goal={goal} />
            <AddDepositForm goalId={goal._id} />
          </div>
        )}
        <DepositHistory deposits={deposits} />
      </div>
    </main>
  );
}
