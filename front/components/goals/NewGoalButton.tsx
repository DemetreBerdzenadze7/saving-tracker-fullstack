"use client";

import { useState } from "react";
import IconButton from "@/components/ui/IconButton";
import NewGoalModal from "./NewGoalModal";

type NewGoalButtonProps = {
  label?: string;
};

export default function NewGoalButton({
  label = "New goal",
}: NewGoalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <IconButton
        icon="/images/icon-plus.svg"
        variant="primary"
        onClick={() => setIsOpen(true)}
      >
        {label}
      </IconButton>

      {isOpen && <NewGoalModal onClose={() => setIsOpen(false)} />}
    </>
  );
}
