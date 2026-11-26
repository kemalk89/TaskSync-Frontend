import { test, expect } from "@playwright/test";
import { createNewProject, selectDropdownOption } from "./commands/commands";

test("change ticket status on the ticket view page", async ({
  page,
  request,
}) => {
  await page.goto("http://localhost:3000/projects");
  await page.getByRole("link", { name: "Projects" }).click();

  await test.step("Create a test project", async () => {
    await createNewProject(page, "E2E Status Test Projekt");
    // ensure page navigation completed:
    await expect(
      page.getByText(
        "Noch keine Beschreibung vorhanden. Hier klicken, um eine Beschreibung zu schreiben.",
      ),
    ).toBeVisible();
  });

  const projectId = new URL(page.url()).pathname.split("/").pop();

  let ticketId: number;

  await test.step("Create a ticket with status Todo", async () => {
    const response = await request.post(`/api/backend/ticket`, {
      data: {
        projectId,
        title: "E2E Status Test Ticket",
        type: "task",
        statusId: 1,
      },
    });
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    ticketId = body.ticketId;

    await page.goto(`/tickets/${ticketId}`);
  });

  await test.step("Ticket view shows status Todo", async () => {
    await expect(page.getByRole("button", { name: "Todo" })).toBeVisible();
  });

  await test.step("Change status from Todo to In Progress", async () => {
    await selectDropdownOption(page, { name: "Todo", option: "In Progress" });
  });

  await test.step("Ticket view shows the new status In Progress", async () => {
    await expect(
      page.getByRole("button", { name: "In Progress" }),
    ).toBeVisible();

    // The new status is persisted in the backend
    const ticket = await (
      await request.get(`/api/backend/ticket/${ticketId}`)
    ).json();
    expect(ticket.Status?.id).toBe(2);
    expect(ticket.Status?.name).toBe("In Progress");
  });
});
