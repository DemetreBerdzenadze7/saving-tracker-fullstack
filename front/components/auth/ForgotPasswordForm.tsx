"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";
import useLoading from "@/lib/loading";
import useError, { getErrorMessage } from "@/lib/error";
import { emailRules } from "@/lib/validation";
import axios from "axios";
import { useRouter } from "next/navigation";

interface ForgotPasswordData {
  email: string;
}

const API = process.env.NEXT_PUBLIC_API_URL;

export default function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordData>({ defaultValues: { email: "" } });
  const { loading, setLoading } = useLoading();
  const { error, setError } = useError();
  const router = useRouter();

  const onSubmit = async ({ email }: ForgotPasswordData) => {
    setError("");
    setLoading(true);

    try {
      await axios.post(`${API}/users/forgot-password`, { email });

      router.push(`/reset-password?email=${encodeURIComponent(email)}`);
    } catch (error) {
      setError(getErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <FormField
        label="Email address"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email", emailRules)}
      />

      {error && (
        <p role="alert" className="text-body font-medium text-error">
          {error}
        </p>
      )}

      <SubmitButton loading={loading}>
        {loading ? "Sending..." : "Send reset code"}
      </SubmitButton>

      <Link
        href="/sign-in"
        className="self-center text-body font-medium text-foreground underline"
      >
        Back to sign in
      </Link>
    </form>
  );
}
