"use client";

import Link from "next/link";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";
import { useForm } from "react-hook-form";
import axios from "axios";
import { signIn } from "next-auth/react";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";
import { emailRules, nameRules, newPasswordRules } from "@/lib/validation";

interface NewUser {
  name: string;
  email: string;
  password: string;
}

const API = process.env.NEXT_PUBLIC_API_URL;

export default function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewUser>({
    defaultValues: { name: "", email: "", password: "" },
  });

  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();

  const onSubmit = async (newUser: NewUser) => {
    setError("");
    setLoading(true);

    try {
      await axios.post(`${API}/users/sign-up`, newUser);

      await signIn("credentials", {
        email: newUser.email,
        password: newUser.password,
        callbackUrl: "/",
      });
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
        label="Full name"
        autoComplete="name"
        error={errors.name?.message}
        {...register("name", nameRules)}
      />
      <FormField
        label="Email address"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email", emailRules)}
      />
      <FormField
        label="Password"
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password", newPasswordRules)}
      />

      {error && (
        <p role="alert" className="text-body font-medium text-error">
          {error}
        </p>
      )}

      <SubmitButton loading={loading}>
        {loading ? "Creating account..." : "Create account"}
      </SubmitButton>

      <p className="text-center text-body font-medium text-muted">
        Already have an account?{" "}
        <Link href="/sign-in" className="ml-1 text-foreground underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
