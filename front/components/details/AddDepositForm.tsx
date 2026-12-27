"use client";

import { useState } from "react";
import FormField from "@/components/auth/FormField";

export default function AddDepositForm() {
  const [formData, setFormData] = useState({
    amount: "",
    note: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: add deposit logic
  };

  return (
    <section className="flex flex-col gap-5 rounded-card border border-border bg-surface p-4 tablet:gap-6 tablet:p-6">
      <h2 className="text-title font-semibold">Add deposit</h2>

      <form
        className="flex flex-col gap-5 tablet:gap-6"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-5">
          <FormField
            label="Amount"
            name="amount"
            type="number"
            placeholder="0.00"
            icon="/images/icon-dollar.svg"
            value={formData.amount}
            onChange={handleChange}
          />
          <FormField
            label="Note (optional)"
            name="note"
            placeholder="e.g. Monthly savings"
            autoComplete="off"
            value={formData.note}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-primary px-5 text-body font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-wait disabled:opacity-70"
        >
          Add funds
        </button>
      </form>
    </section>
  );
}
