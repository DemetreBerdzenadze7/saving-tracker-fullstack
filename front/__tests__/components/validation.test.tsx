import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import { signIn } from "next-auth/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";
import SignInForm from "@/components/auth/SignInForm";
import SignUpForm from "@/components/auth/SignUpForm";
import AddDepositForm from "@/components/details/AddDepositForm";
import EditGoalModal from "@/components/goals/EditGoalModal";
import NewGoalModal from "@/components/goals/NewGoalModal";
import { createGoal } from "../helpers";

const fill = async (label: string, value: string) => {
  const input = screen.getByLabelText(label);
  await userEvent.clear(input);
  await userEvent.type(input, value);
};

const clickButton = (name: string) =>
  userEvent.click(screen.getByRole("button", { name }));

const expectError = (label: string, message: string) => {
  const input = screen.getByLabelText(label);
  expect(input).toBeInvalid();
  expect(input).toHaveAccessibleDescription(message);
};

describe("form validation", () => {
  const post = vi.fn();
  const patch = vi.fn();

  beforeEach(() => {
    vi.spyOn(axios, "post").mockImplementation(post);
    vi.spyOn(axios, "patch").mockImplementation(patch);
  });

  it("checks the sign up form", async () => {
    render(<SignUpForm />);

    await clickButton("Create account");
    expectError("Full name", "Please enter your name!");
    expectError("Email address", "Please enter your email!");
    expectError("Password", "Please enter a password!");

    await fill("Full name", "   ");
    await fill("Email address", "nika@test");
    await fill("Password", "12345");
    await clickButton("Create account");
    expectError("Full name", "Please enter your name!");
    expectError("Email address", "Please enter a valid email!");
    expectError("Password", "Password must be at least 6 characters!");

    expect(post).not.toHaveBeenCalled();
  });

  it("removes the error when the value is fixed", async () => {
    render(<SignUpForm />);

    await clickButton("Create account");
    await fill("Full name", "Nika");

    expect(screen.getByLabelText("Full name")).toBeValid();
    expect(
      screen.queryByText("Please enter your name!"),
    ).not.toBeInTheDocument();
  });

  it("checks the sign in form", async () => {
    render(<SignInForm />);

    await clickButton("Sign in");

    expectError("Email address", "Please enter your email!");
    expectError("Password", "Please enter your password!");
    expect(signIn).not.toHaveBeenCalled();
  });

  it("checks the forgot password form", async () => {
    render(<ForgotPasswordForm />);

    await fill("Email address", "nika");
    await clickButton("Send reset code");

    expectError("Email address", "Please enter a valid email!");
    expect(post).not.toHaveBeenCalled();
  });

  it("checks the reset password form", async () => {
    render(<ResetPasswordForm />);

    await fill("Reset code", "123");
    await fill("New password", "12345");
    await fill("Confirm new password", "123456");
    await clickButton("Reset password");
    expectError("Reset code", "Code must be 6 digits!");
    expectError("New password", "Password must be at least 6 characters!");
    expectError("Confirm new password", "Passwords do not match!");

    await fill("New password", "123456");
    expect(screen.getByLabelText("Confirm new password")).toBeValid();
    expect(post).not.toHaveBeenCalled();
  });

  it("checks the new goal form", async () => {
    render(<NewGoalModal onClose={vi.fn()} />);

    await clickButton("Create goal");
    expectError("Goal name", "Please enter a goal name!");
    expectError("Target amount", "Please enter a target amount!");

    await fill("Target amount", "0.5");
    expectError("Target amount", "Target amount must be at least 1!");

    await fill("Target amount", "10.555");
    expectError("Target amount", "Use a number with up to 2 decimals!");

    await fill("Deadline (optional)", "0027-06-01");
    expectError("Deadline (optional)", "Please enter a valid date!");

    expect(post).not.toHaveBeenCalled();
  });

  it("checks the edit goal form", async () => {
    render(<EditGoalModal goal={createGoal()} onClose={vi.fn()} />);

    await fill("Goal name", "   ");
    await fill("Target amount", "-5");
    await clickButton("Save changes");

    expectError("Goal name", "Please enter a goal name!");
    expectError("Target amount", "Target amount must be at least 1!");
    expect(patch).not.toHaveBeenCalled();
  });

  it("checks the deposit form", async () => {
    render(<AddDepositForm goalId="goal-1" />);

    await clickButton("Add funds");
    expectError("Amount", "Please enter an amount!");

    await fill("Amount", "0");
    expectError("Amount", "Amount must be greater than 0!");

    await fill("Amount", "0.01");
    expect(screen.getByLabelText("Amount")).toBeValid();
    expect(post).not.toHaveBeenCalled();
  });
});
