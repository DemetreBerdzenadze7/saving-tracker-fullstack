"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import useError from "@/lib/error";
import useLoading from "@/lib/loading";
import { emailRules, passwordRules } from "@/lib/validation";

interface UserCredentials {
  email: string;
  password: string;
}

export default function SignInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserCredentials>({
    defaultValues: { email: "", password: "" },
  });

  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();
  const router = useRouter();

  const onSubmit = async (user: UserCredentials) => {
    setError("");
    setLoading(true);

    const response = await signIn("credentials", {
      email: user.email,
      password: user.password,
      redirect: false,
    });

    if (response?.error) {
      setError("Email or password is incorrect!");
      setLoading(false);
      return;
    }

    router.push("/");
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

      <div className="flex flex-col gap-3">
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password", passwordRules)}
        />
        <Link
          href="/forgot-password"
          className="self-end text-body font-medium text-muted hover:text-foreground"
        >
          Forgot password?
        </Link>
      </div>

      {error && (
        <p role="alert" className="text-body font-medium text-error">
          {error}
        </p>
      )}

      <SubmitButton loading={loading}>
        {loading ? "Signing in..." : "Sign in"}
      </SubmitButton>

      <p className="text-center text-body font-medium text-muted">
        Don&apos;t have an account?{" "}
        <Link href="/sign-up" className="ml-1 text-foreground underline">
          Create one
        </Link>
      </p>
    </form>
  );
}
