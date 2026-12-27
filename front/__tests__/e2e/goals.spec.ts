import { expect, test } from "@playwright/test";
import {
  addDeposit,
  createGoal,
  getField,
  getText,
  openGoal,
  signUp,
} from "./helpers";

test.beforeEach(async ({ page }) => {
  await signUp(page);
});

test("deposits move the goal to complete", async ({ page }) => {
  await createGoal(page, "Bike", "1000");
  await openGoal(page, "Bike");

  await addDeposit(page, "250");
  await expect(getText(page, "25%")).toBeVisible();
  await expect(getText(page, "$750.00 remaining")).toBeVisible();
  await expect(getText(page, "+$250.00")).toBeVisible();

  await addDeposit(page, "750");
  await expect(getText(page, "Goal complete!")).toBeVisible();
  await expect(page.getByRole("button", { name: "Add funds" })).toBeHidden();

  await page.getByRole("link", { name: "Back" }).click();
  await expect(getText(page, "COMPLETE", true)).toBeVisible();
  await expect(getText(page, "$1,000.00")).toBeVisible();
});

test("user can edit a goal", async ({ page }) => {
  await createGoal(page, "Bike", "1000");
  await openGoal(page, "Bike");

  await page.getByRole("button", { name: "Edit goal" }).click();
  await getField(page, "Goal name").fill("Road bike");
  await getField(page, "Target amount").fill("2000");
  await getField(page, "Deadline (optional)").fill("2030-06-01");
  await page.getByRole("button", { name: "Save changes" }).click();

  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByRole("heading", { name: "Road bike" })).toBeVisible();
  await expect(getText(page, "Due 1 Jun 2030")).toBeVisible();
  await expect(getText(page, "$2,000.00 remaining")).toBeVisible();
});

test("goal form is checked before sending", async ({ page }) => {
  let requests = 0;
  page.on("request", (request) => {
    if (request.url().endsWith("/api/goals")) requests++;
  });

  await page.getByRole("button", { name: "New goal" }).click();
  await page.getByRole("button", { name: "Create goal" }).click();
  await expect(getText(page, "Please enter a goal name!")).toBeVisible();
  await expect(getText(page, "Please enter a target amount!")).toBeVisible();
  expect(requests).toBe(0);

  await getField(page, "Goal name").fill("Bike");
  await getField(page, "Target amount").fill("1000");
  await getField(page, "Deadline (optional)").press("0");
  await getField(page, "Deadline (optional)").press("6");
  await page.getByRole("button", { name: "Create goal" }).click();
  await expect(getText(page, "Please enter a valid date!")).toBeVisible();
  expect(requests).toBe(0);

  await getField(page, "Deadline (optional)").fill("2030-06-01");
  await expect(getText(page, "Please enter a valid date!")).toBeHidden();
  await page.getByRole("button", { name: "Create goal" }).click();
  await expect(getText(page, "Due 1 Jun 2030")).toBeVisible();
});

test("user can delete a goal", async ({ page }) => {
  await createGoal(page, "Bike", "1000");
  await openGoal(page, "Bike");

  await page.getByRole("button", { name: "Delete goal" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Delete goal" })
    .click();

  await expect(page).toHaveURL("/");
  await expect(getText(page, "No goals yet")).toBeVisible();
});

test("user can filter and sort goals", async ({ page }) => {
  await createGoal(page, "Bike", "1000");
  await createGoal(page, "Anniversary", "500");
  const names = page.getByRole("main").getByRole("heading", { level: 3 });
  await expect(names).toHaveText(["Anniversary", "Bike"]);

  await page.getByRole("button", { name: "Sort by" }).click();
  await page.getByRole("button", { name: "Oldest first" }).click();
  await expect(names).toHaveText(["Bike", "Anniversary"]);

  await page.getByRole("button", { name: "Filters" }).click();
  await page.getByRole("button", { name: "Completed" }).click();
  await expect(getText(page, "No goals match this filter")).toBeVisible();
});

test("unknown goal shows the not found page", async ({ page }) => {
  await page.goto("/goals/unknown");

  await expect(
    page.getByRole("heading", { name: "Goal not found" }),
  ).toBeVisible();
});

test("pages fit every screen size", async ({ page }) => {
  await createGoal(page, "Bike", "1000");
  await openGoal(page, "Bike");
  const goalUrl = page.url();

  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });

    for (const url of ["/", goalUrl]) {
      await page.goto(url);
      await expect(page.getByRole("heading", { name: "Bike" })).toBeVisible();

      const pageWidth = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(pageWidth).toBeLessThanOrEqual(width);
    }
  }
});
