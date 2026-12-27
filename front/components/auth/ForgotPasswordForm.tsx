"use client";

import Link from "next/link";
import { useState } from "react";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";
import useLoading from "@/lib/loading";
import useError, { getErrorMessage } from "@/lib/error";
import axios from "axios";
import { useRouter } from "next/navigation";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState<string>("");
  const { loading, setLoading } = useLoading();
  const { error, setError } = useError();
  const router = useRouter();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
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
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <FormField
        label="Email address"
        name="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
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
