"use client";

import { useForm, useWatch } from "react-hook-form";
import FormField from "@/components/auth/FormField";
import DateField from "@/components/ui/DateField";
import Modal from "@/components/ui/Modal";
import ModalActions from "@/components/ui/ModalActions";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import {
  deadlineRules,
  goalNameRules,
  targetAmountRules,
} from "@/lib/validation";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import axios from "axios";
import type { GoalFormData } from "@/types/goal";

type NewGoalModalProps = {
  onClose: () => void;
};

const API = process.env.NEXT_PUBLIC_API_URL;

export default function NewGoalModal({ onClose }: NewGoalModalProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<GoalFormData>({
    defaultValues: { name: "", targetAmount: "", deadline: "" },
  });
  const deadline = useWatch({ control, name: "deadline" });
  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();
  const router = useRouter();
  const { data: session } = useSession();

  const onSubmit = async (formData: GoalFormData) => {
    setError("");
    setLoading(true);

    try {
      await axios.post(`${API}/goals`, formData, {
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      });

      router.refresh();
      onClose();
    } catch (error) {
      setError(getErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <Modal title="New goal" onClose={onClose}>
      <form
        className="flex flex-col gap-6"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="flex flex-col gap-5">
          <FormField
            label="Goal name"
            placeholder="e.g. MacBook Pro M4"
            autoComplete="off"
            error={errors.name?.message}
            {...register("name", goalNameRules)}
          />
          <FormField
            label="Target amount"
            type="number"
            placeholder="0.00"
            icon="/images/icon-dollar.svg"
            error={errors.targetAmount?.message}
            {...register("targetAmount", targetAmountRules)}
          />
          <DateField
            label="Deadline (optional)"
            isEmpty={!deadline}
            error={errors.deadline?.message}
            {...register("deadline", deadlineRules)}
          />
        </div>

        {error && (
          <p role="alert" className="text-body font-medium text-error">
            {error}
          </p>
        )}

        <ModalActions loading={loading} onCancel={onClose}>
          {loading ? "Creating..." : "Create goal"}
        </ModalActions>
      </form>
    </Modal>
  );
}
