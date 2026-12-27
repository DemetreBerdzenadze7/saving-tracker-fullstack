"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import IconButton from "./IconButton";

type DropdownProps = {
  label: string;
  title: string;
  icon: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
};

export default function Dropdown({
  label,
  title,
  icon,
  options,
  value,
  onChange,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleMouseDown = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setIsOpen(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (newValue: string) => {
    onChange(newValue);
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="flex-1 tablet:relative tablet:flex-none">
      <IconButton
        icon={icon}
        expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full"
      >
        {label}
      </IconButton>

      {isOpen && (
        <div className="absolute inset-x-0 top-full z-10 mt-2 rounded-card border border-border bg-surface p-4 shadow-lg tablet:left-auto tablet:w-70">
          <p className="text-small font-medium text-muted">{title}</p>
          <ul>
            {options.map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  aria-pressed={option.value === value}
                  onClick={() => handleSelect(option.value)}
                  className={`flex h-10.5 w-full cursor-pointer items-center justify-between text-left text-body font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-foreground ${
                    option.value === value ? "text-primary" : ""
                  }`}
                >
                  {option.label}
                  {option.value === value && (
                    <Image
                      src="/images/icon-checkmark.svg"
                      alt=""
                      width={20}
                      height={20}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
