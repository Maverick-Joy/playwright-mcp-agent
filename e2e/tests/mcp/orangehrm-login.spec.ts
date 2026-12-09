import { expect, test } from "@e2e/fixtures/customFixtures";

test("log in to OrangeHRM and displays the dashboard", async ({ page, loginPage }) => {
  await loginPage.visit();
  await loginPage.login();
  await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index$/);
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
});
