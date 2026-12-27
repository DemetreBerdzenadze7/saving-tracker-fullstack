"use client";

import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import ModalActions from "@/components/ui/ModalActions";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import type { Goal } from "@/types/goal";

const API = process.env.NEXT_PUBLIC_API_URL;

type DeleteGoalModalProps = {
  goal: Goal;
  onClose: () => void;
};

export default function DeleteGoalModal({
  goal,
  onClose,
}: DeleteGoalModalProps) {
  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();
  const router = useRouter();
  const { data: session } = useSession();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await axios.delete(`${API}/goals/${goal._id}`, {
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      });

      onClose();
      // replace, not push: the Back button must not return to the deleted goal
      router.replace("/");
      router.refresh();
    } catch (error) {
      setError(getErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <Modal title="Delete goal" onClose={onClose}>
      <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
        <p className="text-body font-medium wrap-break-word text-muted">
          Are you sure you want to delete &quot;{goal.name}&quot;? This will also
          delete its deposits.
        </p>

        {error && (
          <p role="alert" className="text-body font-medium text-error">
            {error}
          </p>
        )}

        <ModalActions danger loading={loading} onCancel={onClose}>
          {loading ? "Deleting..." : "Delete goal"}
        </ModalActions>
      </form>
    </Modal>
  );
}
