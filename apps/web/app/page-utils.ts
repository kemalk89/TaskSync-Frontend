import "server-only";

import { Api, ApiResponse, getAPI, UserResponse } from "@app/api";
import { getSessionJwtPayload } from "./shared/getSessionJwtPayload";

/**
 * App Router Pages can call this function to fetch data on server side.
 *
 * This function cannot be used by client side components.
 */
export async function fetchDataById<T>(
  fetchFn: (api: Api) => Promise<ApiResponse<T>>,
): Promise<{
  status: "unauthorized" | "backend_problem" | "no_data_available" | "success";
  statusCode?: number;
  data?: T;
}> {
  const session = await getSessionJwtPayload();
  if (!session) {
    return { status: "unauthorized" };
  }

  const accessToken = session.accessToken;
  if (!accessToken) {
    return { status: "unauthorized" };
  }

  const apiConfig = getAPI()
    .enableServerMode()
    .setBaseUrl(process.env.SERVICE_TASKSYNC as string)
    .setHeaders({
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    });

  const response = await fetchFn(apiConfig);

  if (response.status !== "success") {
    return { status: "backend_problem", statusCode: response.statusCode };
  }

  const data = response.data;
  if (!data) {
    return { status: "no_data_available", statusCode: response.statusCode };
  }

  return {
    status: "success",
    data: data as T,
    statusCode: response.statusCode,
  };
}

/**
 * App Router Pages can call this function to get current user roles.
 * Note, roles are upper case like for example ADMIN.
 */
export async function fetchCurrentUserRoles() {
  const result = await fetchDataById<UserResponse>((api) =>
    api.fetchCurrentUser(),
  );

  return result.data?.roles?.map((role) => role.toUpperCase()) ?? [];
}

/**
 * App Router Pages can call this function to find out whether authenticated user is an admin.
 */
export async function isCurrentUserAdmin() {
  const roles = await fetchCurrentUserRoles();
  return roles.includes("ADMIN");
}
