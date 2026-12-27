"use client";

import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import FormField from "@/components/auth/FormField";
import Spinner from "@/components/ui/Spinner";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";

const API = process.env.NEXT_PUBLIC_API_URL;

type AddDepositFormProps = {
  goalId: string;
};

export default function AddDepositForm({ goalId }: AddDepositFormProps) {
  const [formData, setFormData] = useState({
    amount: "",
    note: "",
  });
  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();
  const router = useRouter();
  const { data: session } = useSession();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await axios.post(
        `${API}/deposits/${goalId}`,
        { amount: formData.amount, note: formData.note },
        { headers: { Authorization: `Bearer ${session?.accessToken}` } },
      );

      setFormData({ amount: "", note: "" });
      router.refresh();
    } catch (error) {
      setError(getErrorMessage(error));
    }

    setLoading(false);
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

        {error && (
          <p role="alert" className="text-body font-medium text-error">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-primary px-5 text-body font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-wait disabled:opacity-70"
        >
          {loading && <Spinner />}
          {loading ? "Adding..." : "Add funds"}
        </button>
      </form>
    </section>
  );
}
