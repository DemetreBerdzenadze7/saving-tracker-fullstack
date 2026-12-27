import type { Metadata } from "next";
import AuthLayout from "@/components/auth/AuthLayout";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot password | Savings Tracker",
};

export default function ForgotPasswordPage() {
  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle={
        "Enter your email address and we'll send\nyou a code to reset it."
      }
      quote={
        "A budget is telling your\nmoney where to go instead of wondering where it went."
      }
      author="Dave Ramsey"
    >
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
