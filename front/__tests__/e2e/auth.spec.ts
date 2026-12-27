import { expect, test } from "@playwright/test";
import { getField, getText, PASSWORD, signIn, signUp } from "./helpers";

test("guests are sent to sign in", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/sign-in/);

  await page.goto("/goals/1");
  await expect(page).toHaveURL(/\/sign-in/);
});

test("user can sign up, log out and sign in again", async ({ page }) => {
  const email = await signUp(page);

  await page.getByRole("button", { name: "Log out" }).click();
  await expect(page).toHaveURL(/\/sign-in/);
  await page.goto("/");
  await expect(page).toHaveURL(/\/sign-in/);

  await signIn(page, email, "wrong-password");
  await expect(getText(page, "Email or password is incorrect!")).toBeVisible();

  await signIn(page, email, PASSWORD);
  await expect(getText(page, "No goals yet")).toBeVisible();
});

test("user can reset a forgotten password", async ({ page }) => {
  const email = await signUp(page);
  await page.getByRole("button", { name: "Log out" }).click();

  await page.getByRole("link", { name: "Forgot password?" }).click();
  await expect(page).toHaveURL(/\/forgot-password/);
  await getField(page, "Email address").fill(email);
  await page.getByRole("button", { name: "Send reset code" }).click();

  await expect(page).toHaveURL(/\/reset-password/);
  await getField(page, "Reset code").fill("123456");
  await getField(page, "New password", true).fill("new-secret");
  await getField(page, "Confirm new password").fill("new-secret");
  await page.getByRole("button", { name: "Reset password" }).click();

  await expect(page).toHaveURL(/\/sign-in/);
  await signIn(page, email, "new-secret");
  await expect(getText(page, "No goals yet")).toBeVisible();
});
