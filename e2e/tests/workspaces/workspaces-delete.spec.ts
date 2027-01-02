import { test, expect, Page, APIRequestContext } from "@playwright/test";

/**
 * Deletes a workspace directly via the API (no UI) to clean up test data.
 */
async function cleanupWorkspaceByName(
  request: APIRequestContext,
  name: string,
) {
  const response = await request.get("/api/backend/v1/workspace");
  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  const workspace = (body.value ?? []).find(
    (ws: { name: string }) => ws.name === name,
  );

  if (!workspace) {
    return; // already deleted
  }

  const deleteResponse = await request.delete(
    `/api/backend/v1/workspace/${workspace.id}`,
  );
  expect(deleteResponse.ok()).toBeTruthy();
}

/**
 * Creates a workspace via the UI so the test is self-contained.
 * Returns the workspace name.
 */
async function createWorkspace(page: Page, name: string) {
  await page
    .getByRole("button", { name: "Neuen Arbeitsbereich anlegen" })
    .click();

  const dialog = page
    .getByRole("dialog")
    .filter({ hasText: "Neuen Arbeitsbereich anlegen" });
  await dialog.locator('input[name="workspaceName"]').fill(name);
  await dialog.getByRole("button", { name: "Save" }).click();

  // Dialog closes and the table refreshes with the new workspace
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("cell", { name })).toBeVisible();
}

test.describe("delete workspace", () => {
  test("confirming the deletion removes the workspace", async ({ page }) => {
    const workspaceName = `E2E Test Workspace Delete ${Date.now()}`;

    await test.step("create a workspace to delete", async () => {
      await page.goto("http://localhost:3000/workspaces");
      await createWorkspace(page, workspaceName);
    });

    await test.step("open the delete confirmation modal", async () => {
      const row = page.getByRole("row").filter({ hasText: workspaceName });
      await row.getByRole("button", { name: "Delete" }).click();

      const modal = page
        .getByRole("dialog")
        .filter({ hasText: "Delete workspace" });
      await expect(modal).toBeVisible();
      await expect(
        modal.getByText(
          `Do you really want to delete the workspace "${workspaceName}"? This cannot be undone.`,
        ),
      ).toBeVisible();
    });

    await test.step("confirm the deletion", async () => {
      const modal = page
        .getByRole("dialog")
        .filter({ hasText: "Delete workspace" });
      await modal.getByRole("button", { name: "Delete" }).click();

      // Success toast is shown and the modal closes
      await expect(
        page.getByText(`Workspace "${workspaceName}" deleted successfully.`),
      ).toBeVisible();
      await expect(modal).toBeHidden();

      // Workspace is gone from the table
      await expect(
        page.getByRole("cell", { name: workspaceName }),
      ).toBeHidden();
    });
  });

  test("cancelling the confirmation keeps the workspace", async ({
    page,
    request,
  }) => {
    const workspaceName = `E2E Test Workspace Keep ${Date.now()}`;

    await test.step("create a workspace to keep", async () => {
      await page.goto("http://localhost:3000/workspaces");
      await createWorkspace(page, workspaceName);
    });

    await test.step("open the delete confirmation modal and cancel", async () => {
      const row = page.getByRole("row").filter({ hasText: workspaceName });
      await row.getByRole("button", { name: "Delete" }).click();

      const modal = page
        .getByRole("dialog")
        .filter({ hasText: "Delete workspace" });
      await expect(modal).toBeVisible();
      await modal.getByRole("button", { name: "Cancel" }).click();

      await expect(modal).toBeHidden();
    });

    await test.step("workspace still exists", async () => {
      await expect(
        page.getByRole("cell", { name: workspaceName }),
      ).toBeVisible();
    });

    await test.step("cleanup: delete workspace via API", async () => {
      await cleanupWorkspaceByName(request, workspaceName);
    });
  });
});
