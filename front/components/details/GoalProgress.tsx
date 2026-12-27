import ProgressBar from "@/components/ui/ProgressBar";
import { formatMoney } from "@/lib/format";
import { getGoalPercent } from "@/lib/goal";
import type { Goal } from "@/types/goal";

type GoalProgressProps = {
  goal: Goal;
};

export default function GoalProgress({ goal }: GoalProgressProps) {
  const { targetAmount, savedAmount } = goal;

  const percent = getGoalPercent(goal);
  const isComplete = savedAmount >= targetAmount;
  const remaining = Math.max(targetAmount - savedAmount, 0);

  let percentColor = "text-primary";
  if (isComplete) percentColor = "text-success";
  else if (percent === 0) percentColor = "text-subtle";

  return (
    <section className="flex flex-col gap-6 rounded-card border border-border bg-surface p-4 tablet:p-6">
      <h2 className="sr-only">Progress</h2>

      <div className="flex items-center justify-between gap-4">
        <p
          className={`font-display text-display-xs font-semibold tablet:text-display ${percentColor}`}
        >
          {percent}%
        </p>
        <p className="text-right text-body font-semibold text-muted tablet:text-title">
          {formatMoney(remaining, 2)} remaining
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <ProgressBar
          percent={percent}
          barColor={isComplete ? "bg-success" : "bg-primary"}
        />
        <div className="flex justify-between gap-4 text-small font-medium">
          <div className="flex flex-col gap-1">
            <p>{formatMoney(savedAmount, 2)}</p>
            <p className="text-muted">Saved so far</p>
          </div>
          <div className="flex flex-col gap-1 text-right">
            <p>of {formatMoney(targetAmount, 2)}</p>
            <p className="text-muted">Target</p>
          </div>
        </div>
      </div>
    </section>
  );
}
