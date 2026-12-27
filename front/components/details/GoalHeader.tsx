import Image from "next/image";
import Link from "next/link";
import DeleteGoalButton from "@/components/goals/DeleteGoalButton";
import EditGoalButton from "@/components/goals/EditGoalButton";
import { formatDate } from "@/lib/format";
import type { Goal } from "@/types/goal";

type GoalHeaderProps = {
  goal: Goal;
};

const actionStyles =
  "h-10 cursor-pointer rounded-full px-3 text-body font-medium transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-foreground tablet:h-12 tablet:px-4";

export default function GoalHeader({ goal }: GoalHeaderProps) {
  return (
    <header className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="flex h-10 items-center gap-1.5 rounded-sm text-body font-medium text-subtle transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-foreground tablet:h-12"
        >
          <Image
            src="/images/icon-chevron-left.svg"
            alt=""
            width={20}
            height={20}
          />
          Back
        </Link>

        <div className="flex tablet:gap-2">
          <EditGoalButton goal={goal} className={actionStyles} />
          <DeleteGoalButton
            goal={goal}
            className={`${actionStyles} text-error`}
          />
        </div>
      </div>

      <h1 className="font-display text-display-xs font-semibold wrap-break-word tablet:text-display">
        {goal.name}
      </h1>

      <div className="flex flex-wrap items-center gap-x-3 text-small font-medium text-muted tablet:text-body">
        <p>
          {goal.deadline ? `Due ${formatDate(goal.deadline)}` : "No deadline"}
        </p>
        <span className="size-1.25 rounded-full bg-muted" />
        <p>Created {formatDate(goal.createdAt)}</p>
      </div>
    </header>
  );
}
