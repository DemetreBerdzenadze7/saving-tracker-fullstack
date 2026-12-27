"use client";

import { useState } from "react";
import type { Goal } from "@/types/goal";
import DeleteGoalModal from "./DeleteGoalModal";

type DeleteGoalButtonProps = {
  goal: Goal;
  className?: string;
};

export default function DeleteGoalButton({
  goal,
  className = "",
}: DeleteGoalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={className}
      >
        Delete goal
      </button>

      {isOpen && (
        <DeleteGoalModal goal={goal} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
