import { Metadata } from "next";
import { redirect } from "next/navigation";
import { ResultResponse, WorkspaceResponse } from "@app/api";
import { fetchDataById } from "../page-utils";
import { getCurrentLanguage, getDictionary } from "../dictionaries";
import { DataFetchingError } from "../shared/DataFetchingError";
import { OnboardingAuth0Page } from "./OnboardingAuth0Page";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getCurrentLanguage();
  const dict = await getDictionary(lang);

  return {
    title: dict.onboarding.title,
  };
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/**
 * Onboarding page for users who signed in via Auth0.
 *
 * Users who already belong to at least one workspace are redirected straight
 * to the application, since they have completed onboarding and shouldn't
 * have to go through it again.
 */
export default async function Page({
  searchParams,
}: Readonly<{
  searchParams: SearchParams;
}>) {
  const params = await searchParams;
  const callbackUrl =
    typeof params.callbackUrl === "string" ? params.callbackUrl : "/";

  const result = await fetchDataById<ResultResponse<WorkspaceResponse[]>>(
    (api) => api.workspace.fetchUserWorkspaces(),
  );

  if (result.status === "error") {
    return <DataFetchingError response={result} />;
  }

  const hasWorkspaces = (result.data?.value?.length ?? 0) > 0;
  if (hasWorkspaces) {
    redirect(callbackUrl);
  }

  return <OnboardingAuth0Page callbackUrl={callbackUrl} />;
}
