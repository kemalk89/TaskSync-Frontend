import { expect, Page, APIRequestContext } from "@playwright/test";

export async function loginCommand(page: Page) {
  await page.getByRole("button", { name: "Auth0" }).click();
}

export async function selectDropdownOption(
  page: Page,
  { name, option }: { name: string; option: string },
) {
  await page.getByRole("button", { name }).click();
  await page.getByRole("button", { name: option }).click();
}

export async function createNewProject(page: Page, title: string) {
  await page.goto("http://localhost:3000/projects");
  await page.getByRole("link", { name: "Projects" }).click();

  await page.getByRole("button", { name: "Neues Projekt anlegen" }).click();

  await page.getByRole("textbox", { name: "Titel *" }).fill(title);

  await page.getByRole("button", { name: "Speichern" }).click();
}

export async function registerNewUser(
  { page, request }: { page: Page; request: APIRequestContext },
  email: string,
  password: string,
) {
  await page.getByRole("link", { name: "Create a new account" }).click();
  await page.getByPlaceholder("Email Adresse eingeben").fill(email);
  await page.getByRole("button", { name: "Starten" }).click();

  // fetch email verification code (this endpoint is only available in development environment!)
  await expect
    .poll(
      async () => {
        // this endpoint is only available in development environment!
        const response = await request.get(
          "/api/backend/v1/onboarding/verification-code",
        );
        return response.status();
      },
      {
        message: "Make sure API eventually succeeds",
        // Poll for 10 seconds
        timeout: 10000,
      },
    )
    .toBe(200);

  const codeResponse = await (
    await request.get("/api/backend/v1/onboarding/verification-code")
  ).json();

  const firstInput = page.getByLabel("Verification code digit 1");
  await firstInput.pressSequentially(codeResponse.code);

  await page.getByRole("button", { name: "Submit Code" }).click();

  // At this moment user is not yet logged in so we should not be able to see the email address in the UI
  await expect(page.getByText(email)).not.toBeVisible();

  await page.locator('input[name="password"]').fill(password);
  await page.getByRole("button", { name: "Continue" }).click();

  // At this moment user should be logged in so we should be able to see the email address in the UI
  await expect(page.getByText(email)).toBeVisible();

  const workspaceName = "E2E Test Workspace";
  await page.locator('input[name="workspaceName"]').fill(workspaceName);
  await page.getByRole("button", { name: "Weiter" }).click();

  const salt = new Date().getMilliseconds();
  const projectName = "E2E Test Project " + salt;
  await page.locator('input[name="projectName"]').fill(projectName);
  await page.getByRole("button", { name: "Speichern" }).click();

  await expect(
    page.getByText("Tickets can be dragged and dropped into this section."),
  ).toBeVisible();
}
