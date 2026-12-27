import type { Metadata } from "next";
import AuthLayout from "@/components/auth/AuthLayout";
import SignInForm from "@/components/auth/SignInForm";

export const metadata: Metadata = {
  title: "Sign in | Savings Tracker",
};

export default function SignInPage() {
  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your account"
      quote="The goal isn't to be rich. It's to have enough."
      author="Morgan Housel"
      divider
    >
      <SignInForm />
    </AuthLayout>
  );
}
