"use client";

import { useState } from "react";
import type { Goal } from "@/types/goal";
import EditGoalModal from "./EditGoalModal";

type EditGoalButtonProps = {
  goal: Goal;
  className?: string;
};

export default function EditGoalButton({
  goal,
  className = "",
}: EditGoalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={className}
      >
        Edit goal
      </button>

      {isOpen && <EditGoalModal goal={goal} onClose={() => setIsOpen(false)} />}
    </>
  );
}
