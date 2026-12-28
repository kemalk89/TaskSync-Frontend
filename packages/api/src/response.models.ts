export interface UserResponse {
  id: string;
  username: string;
  email: string;
  picture: string;
  externalSource?: string;
  selectedLanguage?: string;
  roles?: string[];
  createdDate: string;
  modifiedDate?: string;
}

export interface WorkspaceResponse {
  id: number;
  name: string;
}

export interface ProjectResponse {
  id: number;
  title: string;
  description?: string;
  createdBy?: {
    id: string;
    email: string;
    username: string;
    picture: string;
  };
  projectManager?: UserResponse;
  projectMembers: ProjectMemberResponse[];
  createdDate: string;
}

export interface SprintResponse {
  id: number;
  startDate: string;
  endDate: string;
  tickets: TicketResponse[];
}

export interface ProjectMemberResponse {
  userId: string;
  role: string;
  user: UserResponse;
}

export interface TicketStatusModel {
  id: number;
  name: string;
}

export interface TicketResponse {
  id: string;
  parentId?: number | null;
  title: string;
  assignee: any;
  Status?: { id: number; name: string };
  type: string;
  description?: string;
  createdDate: string;
  labels: TicketLabelResponse[];
  createdBy?: {
    id: string;
    email: string;
    username: string;
    picture: string;
  };
  project: ProjectResponse;
  position: number;
}

export interface TicketLabelResponse {
  id: number;
  text: string;
}

export interface TicketCommentResponse {
  id: string;
  createdBy: any;
  createdDate: any;
  comment: string;
  isDeleted?: boolean;
}

export interface PagedResult<T> {
  pageNumber: number;
  pageSize: number;
  total: number;
  items: T[];
}

export interface BoardResponse {
  id?: number;
  name: string;
  startDate: string;
  endDate: string;
  isActive?: boolean;
  tickets: TicketResponse[];
}

export interface ResultResponse<T> {
  value: T;
  success: boolean;
  error: string;
  errorDetails: string[];
  errorPayload: unknown;
}

export const ResultCodeResourceNotFound = "RESOURCE_NOT_FOUND";
export const ResultCodeNoPermissions = "NO_PERMISSIONS_FOR_THE_OPERATION";
