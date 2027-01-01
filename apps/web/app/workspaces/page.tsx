import { WorkspaceResponse, ResultResponse } from "@app/api";
import { fetchDataById } from "../page-utils";
import { DataFetchingError } from "../shared/DataFetchingError";
import { WorkspacePage } from "./WorkspacePage";

export default async function Page() {
  const result = await fetchDataById<ResultResponse<WorkspaceResponse[]>>(
    (api) => api.workspace.fetchUserWorkspaces(),
  );

  if (result.status === "error") {
    return <DataFetchingError response={result} />;
  }

  return <WorkspacePage workspaces={result.data?.value ?? []} />;
}
