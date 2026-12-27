"use client";

import Link from "next/link";
import { useState } from "react";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";
import useLoading from "@/lib/loading";
import useError, { getErrorMessage } from "@/lib/error";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function ResetPasswordForm() {
  const [formData, setFormData] = useState({
    otpCode: "",
    newPassword: "",
    confirmPassword: "",
  });
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const { loading, setLoading } = useLoading();
  const { error, setError } = useError();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (formData.newPassword !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      await axios.post(`${API}/users/reset-password`, {
        email,
        otpCode: formData.otpCode,
        newPassword: formData.newPassword,
      });

      router.push("/sign-in");
    } catch (error) {
      setError(getErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <FormField
        label="Reset code"
        name="otpCode"
        value={formData.otpCode}
        onChange={handleChange}
        autoComplete="one-time-code"
      />
      <FormField
        label="New password"
        name="newPassword"
        type="password"
        value={formData.newPassword}
        onChange={handleChange}
        autoComplete="new-password"
        hint="At least 6 characters"
      />
      <FormField
        label="Confirm new password"
        name="confirmPassword"
        type="password"
        value={formData.confirmPassword}
        onChange={handleChange}
        autoComplete="new-password"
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
