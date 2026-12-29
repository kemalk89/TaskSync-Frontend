import { test, expect } from "@playwright/test";
import { loginCommand, selectDropdownOption } from "./commands/commands";

test("Create tickets and filter tickets by assignees", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.getByRole("link", { name: "Tickets" }).click();
  // Create new ticket for Deniz
  await page.getByRole("button", { name: "Create ticket" }).click();

  await selectDropdownOption(page, {
    name: "Select project...",
    option: "My First Project",
  });
  await page
    .getByRole("textbox", { name: "Title *" })
    .fill("E2E Test Ticket for Deniz");
  await selectDropdownOption(page, {
    name: "This ticket has the type...",
    option: "Story",
  });
  await selectDropdownOption(page, {
    name: "Who will take care of this ticket...",
    option: "Deniz",
  });
  await page.getByRole("button", { name: "Save" }).click();

  await expect(page.getByText("Ticket created successfully")).toBeVisible();

  // Create new ticket for Kerem
  await page.getByRole("button", { name: "Create ticket" }).click();

  await selectDropdownOption(page, {
    name: "Select project...",
    option: "My First Project",
  });
  await page
    .getByRole("textbox", { name: "Title *" })
    .fill("E2E Test Ticket for Kerem");
  await selectDropdownOption(page, {
    name: "This ticket has the type...",
    option: "Bug",
  });
  await selectDropdownOption(page, {
    name: "Who will take care of this ticket...",
    option: "Kerem",
  });
  await page.getByRole("button", { name: "Save" }).click();

  // Now use filters to find the newly created ticket
  await selectDropdownOption(page, {
    name: "Assignee",
    option: "Kerem",
  });
  await expect(page.getByText("E2E Test Ticket for Kerem")).toBeVisible();
  await expect(page.getByText("E2E Test Ticket for Deniz")).not.toBeVisible();

  await page.getByRole("button", { name: "Deniz" }).click();

  await expect(page.getByText("E2E Test Ticket for Deniz")).toBeVisible();
});
