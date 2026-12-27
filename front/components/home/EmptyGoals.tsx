import Image from "next/image";
import NewGoalButton from "@/components/goals/NewGoalButton";

export default function EmptyGoals() {
  return (
    <div className="flex flex-col items-center gap-8 px-4 py-10">
      <div className="flex max-w-128 flex-col items-center gap-5 text-center">
        <Image src="/images/icon-target.svg" alt="" width={40} height={40} />
        <h3 className="text-heading font-bold">No goals yet</h3>
        <p className="text-body font-medium text-muted">
          Create your first savings goal and start tracking your progress. Every
          deposit brings you one step closer.
        </p>
      </div>
      <NewGoalButton label="Create your first goal" />
    </div>
  );
}
