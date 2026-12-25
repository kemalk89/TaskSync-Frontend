import { WorkspaceResponse, ResultResponse } from "@app/api";
import { fetchDataById } from "../page-utils";
import { DataFetchingError } from "../shared/DataFetchingError";
import { getCurrentLanguage, getDictionary } from "../dictionaries";

export default async function Page() {
  const currentLanguage = await getCurrentLanguage();
  const dictionary = await getDictionary(currentLanguage);

  const result = await fetchDataById<ResultResponse<WorkspaceResponse[]>>(
    (api) => api.workspace.fetchUserWorkspaces(),
  );

  if (result.status === "error") {
    return <DataFetchingError response={result} />;
  }

  return (
    <div>
      <h2>{dictionary["navbar"]["workspaces"]}</h2>
      {result.data?.value.map((workspace) => (
        <div key={workspace.id}>{workspace.name}</div>
      ))}
    </div>
  );
}
