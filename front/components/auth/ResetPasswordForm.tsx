"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";
import useLoading from "@/lib/loading";
import useError, { getErrorMessage } from "@/lib/error";
import { newPasswordRules, otpCodeRules } from "@/lib/validation";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";

interface ResetPasswordData {
  otpCode: string;
  newPassword: string;
  confirmPassword: string;
}

const API = process.env.NEXT_PUBLIC_API_URL;

export default function ResetPasswordForm() {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<ResetPasswordData>({
    defaultValues: { otpCode: "", newPassword: "", confirmPassword: "" },
  });
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const { loading, setLoading } = useLoading();
  const { error, setError } = useError();
  const router = useRouter();

  const onSubmit = async ({ otpCode, newPassword }: ResetPasswordData) => {
    setError("");

    if (!email) {
      setError("Please request a new reset code first!");
      return;
    }

    setLoading(true);

    try {
      await axios.post(`${API}/users/reset-password`, {
        email,
        otpCode,
        newPassword,
      });

      router.push("/sign-in");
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
        label="Reset code"
        autoComplete="one-time-code"
        inputMode="numeric"
        error={errors.otpCode?.message}
        {...register("otpCode", otpCodeRules)}
      />
      <FormField
        label="New password"
        type="password"
        autoComplete="new-password"
        hint="At least 6 characters"
        error={errors.newPassword?.message}
        {...register("newPassword", {
          ...newPasswordRules,
          deps: "confirmPassword",
        })}
      />
      <FormField
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword", {
          validate: (value) =>
            value === getValues("newPassword") || "Passwords do not match!",
        })}
      />

      {error && (
        <p role="alert" className="text-body font-medium text-error">
          {error}
        </p>
      )}

      <SubmitButton loading={loading}>
        {loading ? "Resetting..." : "Reset password"}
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
