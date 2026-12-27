"use client";

import { useState } from "react";
import FormField from "@/components/auth/FormField";
import DateField from "@/components/ui/DateField";
import Modal from "@/components/ui/Modal";
import ModalActions from "@/components/ui/ModalActions";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import axios from "axios";

type NewGoalModalProps = {
  onClose: () => void;
};

const API = process.env.NEXT_PUBLIC_API_URL;

export default function NewGoalModal({ onClose }: NewGoalModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    targetAmount: "",
    deadline: "",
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
        `${API}/goals`,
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
    <Modal title="New goal" onClose={onClose}>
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
          {loading ? "Creating..." : "Create goal"}
        </ModalActions>
      </form>
    </Modal>
  );
}
