import { test as setup, expect } from "@playwright/test";
import path from "node:path";
import { loginCommand } from "./../commands/commands";

const authFile = path.join(__dirname, "../../playwright/.auth/user.json");

setup("Setup authentication for Test User (Auth0)", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await loginCommand(page);

  const onboardingForm = page.getByText("Enter name of your Workspace");
  const landingPage = page.getByText("Ideas for this page");

  await expect(onboardingForm.or(landingPage)).toBeVisible();
  const isVisibleOnboarding = await onboardingForm.isVisible();

  if (isVisibleOnboarding) {
    const workspaceName = "E2E Test Workspace";
    await page.locator('input[name="workspaceName"]').fill(workspaceName);
    await page.getByRole("button", { name: "Continue" }).click();

    const salt = new Date().getMilliseconds();
    const projectName = "E2E Test Project " + salt;
    await page.locator('input[name="projectName"]').fill(projectName);
    await page.getByRole("button", { name: "Save" }).click();

    await expect(
      page.getByText("Tickets can be dragged and dropped into this section."),
    ).toBeVisible();
  }

  await page.context().storageState({ path: authFile });
});
