import "server-only";

export const envServiceTaskSync = process.env.SERVICE_TASKSYNC as string;
export const envAudience = process.env.AUTH_AUDIENCE;
export const envTokenendpoint = process.env.AUTH_AUTH0_TOKEN_ENDPOINT;
export const envClientId = process.env.AUTH_AUTH0_ID;
export const envClientSecret = process.env.AUTH_AUTH0_SECRET;
export const envAuthUsernamePasswordUrl =
  process.env.AUTH_USERNAME_PASSWORD_URL;
