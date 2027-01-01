import { Metadata } from "next";
import { redirect } from "next/navigation";
import { ResultResponse, WorkspaceResponse } from "@app/api";
import { fetchDataById } from "../page-utils";
import { getCurrentLanguage, getDictionary } from "../dictionaries";
import { DataFetchingError } from "../shared/DataFetchingError";
import {
  OnboardingPage,
  OnboardingPageViews,
} from "../onboarding/client-components/OnboardingPage";
import { auth } from "../auth";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getCurrentLanguage();
  const dict = await getDictionary(lang);

  return {
    title: dict.onboarding.title,
  };
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/**
 * Onboarding page for users who are in registration process or signed in via Auth0.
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
  const session = await auth();

  const params = await searchParams;
  const callbackUrl =
    typeof params.callbackUrl === "string" ? params.callbackUrl : "/";

  if (session?.user) {
    const result = await fetchDataById<ResultResponse<WorkspaceResponse[]>>(
      (api) => api.workspace.fetchUserWorkspaces(),
    );

    if (result.status === "error") {
      return <DataFetchingError response={result} />;
    }

    const hasWorkspaces = (result.data?.value?.length ?? 0) > 0;
    if (hasWorkspaces) {
      // if user is authenticated and has at least 1 workspace this implies onboarding already completed
      return redirect(callbackUrl);
    }
  }

  return (
    <OnboardingPage
      callbackUrl={callbackUrl}
      currentView={params.view as OnboardingPageViews}
    />
  );
}
