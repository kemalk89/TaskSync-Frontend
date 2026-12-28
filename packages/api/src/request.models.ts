export type CreateWorkspaceCommand = {
  name: string;
};

export interface CreateProjectRequest {
  title: string;
  description?: string;
  projectManagerId?: string | null;
}

export type UpdateProjectCommand = Partial<CreateProjectRequest>;

export interface CreateTicketCommand {
  projectId: number;
  title: string;
  description?: string;
  assignee?: string;
  type: string;
  labels: { labelId: string; title: string }[];
}

export interface CreateSubtaskCommand {
  projectId: number;
  title: string;
  description?: string;
  assignee?: string;
  type?: string;
}

export type UpdateTicketCommand = Partial<CreateTicketCommand> & {
  id?: number;
  statusId?: number;
  position?: number;
};

export type ReorderTicketsCommand = Array<{
  ticketId: number;
  position: number;
  statusId?: number;
}>;

export type CreateSprintCommand = {
  endDate: Date;
  ticketIds: number[];
};
