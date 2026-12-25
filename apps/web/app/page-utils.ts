import "server-only";

import { Api, ApiResponse, getAPI, UserResponse } from "@app/api";
import { getSessionJwtPayload } from "./shared/getSessionJwtPayload";
import { envServiceTaskSync } from "./environment-variables";

/**
 * App Router Pages can call this function to fetch data on server side.
 *
 * This function cannot be used by client side components.
 */
export async function fetchDataById<T>(
  fetchFn: (api: Api) => Promise<ApiResponse<T>>,
): Promise<ApiResponse<T>> {
  const session = await getSessionJwtPayload();
  if (!session) {
    return { status: "error", statusCode: 401 };
  }

  const accessToken = session.accessToken;
  if (!accessToken) {
    return { status: "error", statusCode: 401 };
  }

  const apiConfig = getAPI()
    .enableServerMode()
    .setBaseUrl(envServiceTaskSync)
    .setHeaders({
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    });

  return await fetchFn(apiConfig);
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
