"use client";

import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import FormField from "@/components/auth/FormField";
import Spinner from "@/components/ui/Spinner";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import { depositAmountRules } from "@/lib/validation";

const API = process.env.NEXT_PUBLIC_API_URL;

type DepositFormData = {
  amount: string;
  note: string;
};

type AddDepositFormProps = {
  goalId: string;
};

export default function AddDepositForm({ goalId }: AddDepositFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DepositFormData>({ defaultValues: { amount: "", note: "" } });
  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();
  const router = useRouter();
  const { data: session } = useSession();

  const onSubmit = async (formData: DepositFormData) => {
    setError("");
    setLoading(true);

    try {
      await axios.post(`${API}/deposits/${goalId}`, formData, {
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      });

      reset();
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
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="flex flex-col gap-5">
          <FormField
            label="Amount"
            type="number"
            placeholder="0.00"
            icon="/images/icon-dollar.svg"
            error={errors.amount?.message}
            {...register("amount", depositAmountRules)}
          />
          <FormField
            label="Note (optional)"
            placeholder="e.g. Monthly savings"
            autoComplete="off"
            {...register("note")}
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
