import Image from "next/image";
import Link from "next/link";
import ProgressBar from "@/components/ui/ProgressBar";
import { formatDate, formatMoney } from "@/lib/format";
import { getGoalPercent } from "@/lib/goal";
import type { Goal } from "@/types/goal";

type GoalCardProps = {
  goal: Goal;
  highlighted?: boolean;
  className?: string;
};

export default function GoalCard({
  goal,
  highlighted = false,
  className = "",
}: GoalCardProps) {
  const { _id, name, targetAmount, savedAmount, deadline } = goal;

  const percent = getGoalPercent(goal);
  const isComplete = savedAmount >= targetAmount;
  // only a goal in progress can be orange
  const isOrange = highlighted && percent > 0 && !isComplete;

  let percentColor = "text-primary";
  if (isOrange) percentColor = "text-foreground";
  else if (isComplete) percentColor = "text-success";
  else if (percent === 0) percentColor = "text-subtle";

  let barColor = "bg-primary";
  if (isOrange) barColor = "bg-foreground";
  else if (isComplete) barColor = "bg-success";

  return (
    <Link
      href={`/goals/${_id}`}
      className={`relative flex flex-col gap-4 overflow-hidden rounded-card border p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground tablet:gap-6 tablet:p-6 ${
        isOrange
          ? "border-border-light bg-linear-[96deg] from-primary-dark to-primary hover:border-foreground"
          : "border-border bg-surface hover:border-subtle"
      } ${className}`}
    >
      {!isOrange && (
        <Image
          src="/images/pattern-grid.svg"
          alt=""
          width={408}
          height={272}
          className="absolute top-0 right-0 max-w-none"
        />
      )}

      <div className="relative flex items-center gap-2.5">
        <h3 className="min-w-0 flex-1 truncate text-title font-semibold">
          {name}
        </h3>
        {isComplete && (
          <span className="rounded-full border border-success bg-success-dark px-2.25 py-0.75 text-tiny font-semibold text-success">
            COMPLETE
          </span>
        )}
      </div>

      <div className="relative flex flex-1 flex-col justify-end gap-4">
        <p
          className={`font-display text-display-xs font-semibold tablet:text-display ${percentColor}`}
        >
          {percent}%
        </p>
        <ProgressBar
          percent={percent}
          barColor={barColor}
          trackColor={isOrange ? "bg-primary-darker" : "bg-field"}
        />
      </div>

      <div className="relative flex flex-wrap items-center gap-x-2 text-small font-medium">
        <p>
          {formatMoney(savedAmount)} of {formatMoney(targetAmount)}
        </p>
        <span
          className={`size-1 rounded-full bg-foreground ${isOrange ? "opacity-40" : "opacity-70"}`}
        />
        <p className={isOrange ? "" : "opacity-70"}>
          {deadline ? `Due ${formatDate(deadline)}` : "No deadline"}
        </p>
      </div>
    </Link>
  );
}
