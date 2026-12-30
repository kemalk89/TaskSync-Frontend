import { test, expect } from "@playwright/test";
import { registerNewUser } from "./../commands/commands";

// Reset storage state to avoid being authenticated
test.use({ storageState: { cookies: [], origins: [] } });

test("New user onboarding", async ({ page, request }) => {
  const salt = new Date().getMilliseconds();
  const email = `e2e-user-onboarding-${salt}@tasksync.test`;
  // No need to introduce a secret for the password - it's only used in tests with a throwaway database.
  const dummyPassword = "Password!1";

  await page.goto("http://localhost:3000");

  await registerNewUser({ page, request }, email, dummyPassword);

  await test.step("Logout and Login should work", async () => {
    await page.getByText(email).click();
    await page.getByText("Sign Out").click();

    await page.locator('input[name="email"]').fill(email);
    await page.locator('input[name="password"]').fill(dummyPassword);
    await page.getByRole("button", { name: "Login" }).click();

    await expect(
      page.getByText("Tickets can be dragged and dropped into this section."),
    ).toBeVisible();
  });
});
