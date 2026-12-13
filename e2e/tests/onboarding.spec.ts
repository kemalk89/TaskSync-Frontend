import { test, expect } from "@playwright/test";

// Reset storage state to avoid being authenticated
test.use({ storageState: { cookies: [], origins: [] } });

test("New user onboarding", async ({ page, request }) => {
  const email = `e2e-user-onboarding@tasksync.test`;

  await page.goto("http://localhost:3000");

  await page.getByRole("link", { name: "Create a new account" }).click();
  await page.getByPlaceholder("Email Adresse eingeben").fill(email);
  await page.getByRole("button", { name: "Starten" }).click();

  // this endpoint is only available in development environment!
  const codeResponse = await (
    await request.get("/api/backend/v1/onboarding/verification-code")
  ).json();

  const firstInput = page.getByLabel("Verification code digit 1");
  await firstInput.pressSequentially(codeResponse.code);

  await page.getByRole("button", { name: "Submit Code" }).click();
});
