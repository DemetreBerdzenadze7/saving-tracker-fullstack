"use client";

import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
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
import type { Goal, GoalFormData } from "@/types/goal";

const API = process.env.NEXT_PUBLIC_API_URL;

type EditGoalModalProps = {
  goal: Goal;
  onClose: () => void;
};

export default function EditGoalModal({ goal, onClose }: EditGoalModalProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<GoalFormData>({
    defaultValues: {
      name: goal.name,
      targetAmount: String(goal.targetAmount),
      deadline: goal.deadline ? goal.deadline.slice(0, 10) : "",
    },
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
      await axios.patch(`${API}/goals/${goal._id}`, formData, {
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
    <Modal title="Edit goal" onClose={onClose}>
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
          {loading ? "Saving..." : "Save changes"}
        </ModalActions>
      </form>
    </Modal>
  );
}
