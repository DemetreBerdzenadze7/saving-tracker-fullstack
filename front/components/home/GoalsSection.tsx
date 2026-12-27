"use client";

import { useState } from "react";
import Dropdown from "@/components/ui/Dropdown";
import {
  FILTER_OPTIONS,
  filterGoals,
  SORT_OPTIONS,
  sortGoals,
} from "@/lib/goal";
import type { Goal } from "@/types/goal";
import EmptyGoals from "./EmptyGoals";
import GoalCard from "./GoalCard";

type GoalsSectionProps = {
  goals: Goal[];
};

const CARDS_IN_GROUP = 4;

const cardStyles = [
  "min-h-60 tablet:col-span-2",
  "min-h-50 tablet:min-h-60",
  "min-h-50 tablet:min-h-60",
  "min-h-65 tablet:col-span-2 tablet:min-h-60 desktop:col-span-1 desktop:row-span-2 desktop:row-start-1",
];

export default function GoalsSection({ goals }: GoalsSectionProps) {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");

  const visibleGoals = sortGoals(filterGoals(goals, filter), sort);

  const groups: Goal[][] = [];
  for (let i = 0; i < visibleGoals.length; i += CARDS_IN_GROUP) {
    groups.push(visibleGoals.slice(i, i + CARDS_IN_GROUP));
  }

  return (
    <section className="flex flex-col gap-6 pt-5">
      <div className="flex flex-col gap-5 tablet:flex-row tablet:items-center tablet:justify-between">
        <h2 className="text-heading font-bold">Your goals</h2>
        <div className="relative flex gap-4">
          <Dropdown
            label="Filters"
            title="Filter by"
            icon="/images/icon-filter.svg"
            options={FILTER_OPTIONS}
            value={filter}
            onChange={setFilter}
          />
          <Dropdown
            label="Sort by"
            title="Sort by"
            icon="/images/icon-sort.svg"
            options={SORT_OPTIONS}
            value={sort}
            onChange={setSort}
          />
        </div>
      </div>

      {goals.length === 0 && <EmptyGoals />}

      {goals.length > 0 && visibleGoals.length === 0 && (
        <p className="py-10 text-center text-body font-medium text-muted">
          No goals match this filter
        </p>
      )}

      {groups.map((group, groupIndex) => {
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
