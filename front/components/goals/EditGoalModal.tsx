"use client";

import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import FormField from "@/components/auth/FormField";
import DateField from "@/components/ui/DateField";
import Modal from "@/components/ui/Modal";
import ModalActions from "@/components/ui/ModalActions";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import type { Goal } from "@/types/goal";

const API = process.env.NEXT_PUBLIC_API_URL;

type EditGoalModalProps = {
  goal: Goal;
  onClose: () => void;
};

export default function EditGoalModal({ goal, onClose }: EditGoalModalProps) {
  // the form starts with the current data of the goal
  const [formData, setFormData] = useState({
    name: goal.name,
    targetAmount: String(goal.targetAmount),
    // "2026-06-01T00:00:00.000Z" -> "2026-06-01", the date input needs this format
    deadline: goal.deadline ? goal.deadline.slice(0, 10) : "",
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
      await axios.patch(
        `${API}/goals/${goal._id}`,
        {
          name: formData.name,
          targetAmount: formData.targetAmount,
          deadline: formData.deadline,
        },
        { headers: { Authorization: `Bearer ${session?.accessToken}` } },
      );

      router.refresh();
      onClose();
    } catch (error) {
      setError(getErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <Modal title="Edit goal" onClose={onClose}>
      <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-5">
          <FormField
            label="Goal name"
            name="name"
            placeholder="e.g. MacBook Pro M4"
            autoComplete="off"
            value={formData.name}
            onChange={handleChange}
          />
          <FormField
            label="Target amount"
            name="targetAmount"
            type="number"
            placeholder="0.00"
            icon="/images/icon-dollar.svg"
            value={formData.targetAmount}
            onChange={handleChange}
          />
          <DateField
            label="Deadline (optional)"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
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
