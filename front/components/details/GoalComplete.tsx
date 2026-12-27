import Image from "next/image";
import { formatMoney } from "@/lib/format";
import type { Goal } from "@/types/goal";

type GoalCompleteProps = {
  goal: Goal;
  depositCount: number;
};

export default function GoalComplete({
  goal,
  depositCount,
}: GoalCompleteProps) {
  return (
    <section className="flex min-w-0 flex-col gap-10 rounded-card border border-border bg-surface px-4 py-10 tablet:px-6 tablet:py-12">
      <span className="flex size-16 items-center justify-center rounded-full bg-success-dark">
        <Image src="/images/icon-checkmark.svg" alt="" width={32} height={32} />
      </span>

      <div className="flex flex-col gap-6">
        <p className="font-display text-display font-semibold text-success">
          100%
        </p>
        <div className="flex flex-col gap-2.5">
          <h2 className="text-heading font-bold">Goal complete!</h2>
          <p className="text-body font-medium wrap-break-word text-muted">
            Congratulations! You reached your{" "}
            {formatMoney(goal.targetAmount, 2)} target. Time to enjoy what you
            saved for.
          </p>
        </div>
      </div>

      <div className="flex gap-5 tablet:gap-8">
        <div className="flex flex-col gap-2 tablet:min-w-25">
          <p className="text-logo font-bold min-[22.5rem]:text-heading">
            {depositCount}
          </p>
          <p className="text-body font-medium text-muted">
            {depositCount === 1 ? "Deposit" : "Deposits"}
          </p>
        </div>
        <div className="w-px shrink-0 bg-border" />
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-logo font-bold min-[22.5rem]:text-heading wrap-break-word">
            {formatMoney(goal.savedAmount, 2)}
          </p>
          <p className="text-body font-medium text-muted">Total saved</p>
        </div>
      </div>
    </section>
  );
}
