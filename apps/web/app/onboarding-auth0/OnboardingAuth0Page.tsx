"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CardLayout } from "../shared/layouts/CardLayout";
import { EnterWorkspaceNameForm } from "../onboarding/client-components/EnterWorkspaceNameForm";
import { EnterFirstProjectNameForm } from "../onboarding/client-components/EnterFirstProjectNameForm";
import { useTranslation } from "@app/ui-components";

export const OnboardingAuth0Page = ({
  callbackUrl,
}: {
  callbackUrl?: string;
}) => {
  const router = useRouter();
  const { t } = useTranslation();
  const [view, setView] = useState<"workspaceName" | "projectName">(
    "workspaceName",
  );

  const getTitle = () => {
    if (view === "workspaceName") {
      return t("onboarding.workspaceNameTitle");
    }

    return t("onboarding.projectNameTitle");
  };

  return (
    <CardLayout title={getTitle()}>
      {view === "workspaceName" && (
        <EnterWorkspaceNameForm
          onSubmitted={() => {
            setView("projectName");
          }}
        />
      )}
      {view === "projectName" && (
        <EnterFirstProjectNameForm
          onSubmitted={(projectId) => {
            const target =
              callbackUrl && callbackUrl !== "/"
                ? callbackUrl
                : `/projects/${projectId}?tab=backlog`;
            router.push(target);
          }}
        />
      )}
    </CardLayout>
  );
};
