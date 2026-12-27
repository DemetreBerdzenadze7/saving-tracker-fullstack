import IconButton from "@/components/ui/IconButton";
import type { Goal } from "@/types/goal";
import GoalCard from "./GoalCard";

type GoalsSectionProps = {
  goals: Goal[];
};

const CARDS_IN_GROUP = 4;

// place of each card in a group: wide, small, small, tall
const cardStyles = [
  "min-h-60 tablet:col-span-2",
  "min-h-50 tablet:min-h-60",
  "min-h-50 tablet:min-h-60",
  "min-h-65 tablet:col-span-2 tablet:min-h-60 desktop:col-span-1 desktop:row-span-2 desktop:row-start-1",
];

export default function GoalsSection({ goals }: GoalsSectionProps) {
  const groups: Goal[][] = [];
  for (let i = 0; i < goals.length; i += CARDS_IN_GROUP) {
    groups.push(goals.slice(i, i + CARDS_IN_GROUP));
  }

  return (
    <section className="flex flex-col gap-6 pt-5">
      <div className="flex flex-col gap-5 tablet:flex-row tablet:items-center tablet:justify-between">
        <h2 className="text-heading font-bold">Your goals</h2>
        <div className="flex gap-4">
          <IconButton
            icon="/images/icon-filter.svg"
            className="flex-1 tablet:flex-none"
          >
            Filters
          </IconButton>
          <IconButton
            icon="/images/icon-sort.svg"
            className="flex-1 tablet:flex-none"
          >
            Sort by
          </IconButton>
        </div>
      </div>

      {groups.map((group, groupIndex) => {
        // on desktop the tall card is on the right, in every second group on the left
        const tallOnLeft =
          groupIndex % 2 === 1 && group.length === CARDS_IN_GROUP;

        return (
          <div
            key={group[0]._id}
            className="grid gap-6 tablet:grid-cols-2 desktop:grid-cols-3"
          >
            {group.map((goal, index) => (
              <GoalCard
                key={goal._id}
                goal={goal}
                highlighted={index === 0}
                className={`${cardStyles[index]} ${
                  index === 3
                    ? tallOnLeft
                      ? "desktop:col-start-1"
                      : "desktop:col-start-3"
                    : ""
                }`}
              />
            ))}
          </div>
        );
      })}
    </section>
  );
}
