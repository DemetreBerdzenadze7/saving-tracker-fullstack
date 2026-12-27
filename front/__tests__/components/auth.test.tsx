import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import { signIn, signOut } from "next-auth/react";
import { describe, expect, it, vi } from "vitest";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import LogOutButton from "@/components/auth/LogOutButton";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";
import SignInForm from "@/components/auth/SignInForm";
import SignUpForm from "@/components/auth/SignUpForm";
import { API, createApiError, router } from "../helpers";

const EMAIL = "nika@test.com";
const PASSWORD = "secret123";

const fill = (label: string, value: string) =>
  userEvent.type(screen.getByLabelText(label), value);

const clickButton = (name: string) =>
  userEvent.click(screen.getByRole("button", { name }));

const signInResponse = (error: string | null = null) => ({
  error,
  status: error ? 401 : 200,
  ok: !error,
  url: null,
});

describe("SignInForm", () => {
  const submit = async () => {
    render(<SignInForm />);
    await fill("Email address", EMAIL);
    await fill("Password", PASSWORD);
    await clickButton("Sign in");
  };

  it("signs in and goes to the home page", async () => {
    vi.mocked(signIn).mockResolvedValue(signInResponse());
    await submit();

    expect(signIn).toHaveBeenCalledWith("credentials", {
      email: EMAIL,
      password: PASSWORD,
      redirect: false,
    });
    expect(router.push).toHaveBeenCalledWith("/");
  });

  it("shows an error for wrong credentials", async () => {
    vi.mocked(signIn).mockResolvedValue(signInResponse("CredentialsSignin"));
    await submit();

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Email or password is incorrect!",
    );
    expect(router.push).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeEnabled();
  });

  it("disables the button while loading", async () => {
    vi.mocked(signIn).mockReturnValue(new Promise(() => {}));
    await submit();

    expect(
      screen.getByRole("button", { name: "Signing in..." }),
    ).toBeDisabled();
  });
});

describe("SignUpForm", () => {
  const submit = async () => {
    render(<SignUpForm />);
    await fill("Full name", "Nika");
    await fill("Email address", EMAIL);
    await fill("Password", PASSWORD);
    await clickButton("Create account");
  };

  it("creates the account and signs in", async () => {
    const post = vi.spyOn(axios, "post").mockResolvedValue({});
    await submit();

    expect(post).toHaveBeenCalledWith(`${API}/users/sign-up`, {
      name: "Nika",
      email: EMAIL,
      password: PASSWORD,
    });
    expect(signIn).toHaveBeenCalledWith("credentials", {
      email: EMAIL,
      password: PASSWORD,
      callbackUrl: "/",
    });
  });

  it("shows the backend error and does not sign in", async () => {
    vi.spyOn(axios, "post").mockRejectedValue(
      createApiError(409, "Email already exists!"),
    );
    await submit();

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Email already exists!",
    );
    expect(signIn).not.toHaveBeenCalled();
  });
});

describe("ForgotPasswordForm", () => {
  const submit = async (email: string) => {
    render(<ForgotPasswordForm />);
    await fill("Email address", email);
    await clickButton("Send reset code");
  };

  it("sends the code and passes the email to the next page", async () => {
    const post = vi.spyOn(axios, "post").mockResolvedValue({});
    await submit("nika+1@test.com");

    expect(post).toHaveBeenCalledWith(`${API}/users/forgot-password`, {
      email: "nika+1@test.com",
    });
    expect(router.push).toHaveBeenCalledWith(
      "/reset-password?email=nika%2B1%40test.com",
    );
  });

  it("shows the backend error", async () => {
    vi.spyOn(axios, "post").mockRejectedValue(
      createApiError(404, "User not found!"),
    );
    await submit(EMAIL);

    expect(screen.getByRole("alert")).toHaveTextContent("User not found!");
    expect(router.push).not.toHaveBeenCalled();
  });
});

describe("ResetPasswordForm", () => {
  const submit = async (confirmPassword: string) => {
    render(<ResetPasswordForm />);
    await fill("Reset code", "123456");
    await fill("New password", PASSWORD);
    await fill("Confirm new password", confirmPassword);
    await clickButton("Reset password");
  };

  it("sends the email from the url with the new password", async () => {
    const post = vi.spyOn(axios, "post").mockResolvedValue({});
    await submit(PASSWORD);

    expect(post).toHaveBeenCalledWith(`${API}/users/reset-password`, {
      email: EMAIL,
      otpCode: "123456",
      newPassword: PASSWORD,
    });
    expect(router.push).toHaveBeenCalledWith("/sign-in");
  });

  it("does not send different passwords", async () => {
    const post = vi.spyOn(axios, "post");
    await submit("another123");

    expect(
      screen.getByLabelText("Confirm new password"),
    ).toHaveAccessibleDescription("Passwords do not match!");
    expect(post).not.toHaveBeenCalled();
  });

  it("shows the backend error", async () => {
    vi.spyOn(axios, "post").mockRejectedValue(
      createApiError(400, "Invalid OTP code!"),
    );
    await submit(PASSWORD);

    expect(screen.getByRole("alert")).toHaveTextContent("Invalid OTP code!");
    expect(router.push).not.toHaveBeenCalled();
  });
});

describe("LogOutButton", () => {
  it("logs out to the sign in page", async () => {
    render(<LogOutButton />);
    await clickButton("Log out");

    expect(signOut).toHaveBeenCalledWith({ callbackUrl: "/sign-in" });
  });
});
