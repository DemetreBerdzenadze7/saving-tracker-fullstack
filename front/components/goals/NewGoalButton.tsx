"use client";

import { useState } from "react";
import IconButton from "@/components/ui/IconButton";
import NewGoalModal from "./NewGoalModal";

export default function NewGoalButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <IconButton
        icon="/images/icon-plus.svg"
        variant="primary"
        onClick={() => setIsOpen(true)}
      >
        New goal
      </IconButton>

      {isOpen && <NewGoalModal onClose={() => setIsOpen(false)} />}
    </>
  );
}
