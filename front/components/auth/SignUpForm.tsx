"use client";

import Link from "next/link";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";
import { useState } from "react";
import axios from "axios";
import { signIn } from "next-auth/react";
import useError, { getErrorMessage } from "@/lib/error";
import useLoading from "@/lib/loading";

interface NewUser {
  name: string;
  email: string;
  password: string;
}

const API = process.env.NEXT_PUBLIC_API_URL;

export default function SignUpForm() {
  const [newUser, setNewUser] = useState<NewUser>({
    name: "",
    email: "",
    password: "",
  });

  const { error, setError } = useError();
  const { loading, setLoading } = useLoading();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setNewUser({ ...newUser, [name]: value });
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await axios.post(`${API}/users/sign-up`, {
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
      });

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
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <FormField
        label="Full name"
        name="name"
        autoComplete="name"
        value={newUser.name}
        onChange={handleChange}
      />
      <FormField
        label="Email address"
        name="email"
        type="email"
        value={newUser.email}
        onChange={handleChange}
        autoComplete="email"
      />
      <FormField
        label="Password"
        name="password"
        type="password"
        value={newUser.password}
        onChange={handleChange}
        autoComplete="new-password"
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
