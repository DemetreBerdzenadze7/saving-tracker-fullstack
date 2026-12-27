import { expect, type Page } from "@playwright/test";

export const PASSWORD = "secret123";

export const getText = (page: Page, text: string, exact = false) =>
  page.getByText(text, { exact }).filter({ visible: true });

export const getField = (page: Page, label: string, exact = false) =>
  page.getByLabel(label, { exact }).filter({ visible: true });

export const createEmail = () => `user-${crypto.randomUUID()}@test.com`;

export const signUp = async (page: Page) => {
  const email = createEmail();

  await page.goto("/sign-up");
  await getField(page, "Full name").fill("Nika");
  await getField(page, "Email address").fill(email);
  await getField(page, "Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(getText(page, "No goals yet")).toBeVisible();

  return email;
};

export const signIn = async (page: Page, email: string, password: string) => {
  await getField(page, "Email address").fill(email);
  await getField(page, "Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
};

export const createGoal = async (page: Page, name: string, target: string) => {
  await page.getByRole("button", { name: "New goal" }).click();
  await getField(page, "Goal name").fill(name);
  await getField(page, "Target amount").fill(target);
  await page.getByRole("button", { name: "Create goal" }).click();
  await expect(page.getByRole("heading", { name, level: 3 })).toBeVisible();
};

export const openGoal = async (page: Page, name: string) => {
  await page.getByRole("link", { name }).click();
  await expect(page.getByRole("heading", { name, level: 1 })).toBeVisible();
};

export const addDeposit = async (page: Page, amount: string) => {
  await getField(page, "Amount").fill(amount);
  await page.getByRole("button", { name: "Add funds" }).click();
};
