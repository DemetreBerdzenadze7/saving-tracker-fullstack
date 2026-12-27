import type { Metadata } from "next";
import AuthLayout from "@/components/auth/AuthLayout";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Sign up | Savings Tracker",
};

export default function SignUpPage() {
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start tracking your savings goals"
      quote={
        "Do not save what is left\nafter spending, but spend what\nis left after saving."
      }
      author="Warren Buffett"
    >
      <SignUpForm />
    </AuthLayout>
  );
}
