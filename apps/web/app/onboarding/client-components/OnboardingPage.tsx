"use client";

import { useState } from "react";
import { EnterEmailVerificationCodeForm } from "./EnterEmailVerificationCodeForm";
import { EnterPasswordForm } from "./EnterPasswordForm";
import { CardLayout } from "../../shared/layouts/CardLayout";
import { EnterEmailForm } from "./EnterEmailForm";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { EnterFirstProjectNameForm } from "./EnterFirstProjectNameForm";
import { EnterWorkspaceNameForm } from "./EnterWorkspaceNameForm";
import { useTranslation } from "@app/ui-components";

export type OnboardingPageViews =
  | null
  | "code"
  | "password"
  | "workspaceName"
  | "projectName";

type Props = {
  currentView?: OnboardingPageViews;
  callbackUrl?: string;
};

export const OnboardingPage = ({ callbackUrl, currentView = null }: Props) => {
  const router = useRouter();
  const { t } = useTranslation();
  const [view, setView] = useState<OnboardingPageViews>(currentView);
  const [email, setEmail] = useState<string>("");
  const [emailVerificationCode, setEmailVerificationCode] = useState("");

  const getTitle = () => {
    if (view === null) {
      return t("onboarding.startTitle");
    }
    if (view === "code") {
      return t("onboarding.verifyEmailTitle");
    }
    if (view === "password") {
      return t("onboarding.passwordTitle");
    }
    if (view === "workspaceName") {
      return t("onboarding.workspaceNameTitle");
    }
    if (view === "projectName") {
      return t("onboarding.projectNameTitle");
    }
    return "";
  };

  return (
    <CardLayout title={getTitle()}>
      {view === null && (
        <EnterEmailForm
          onSubmitted={(email) => {
            setView("code");
            setEmail(email);
          }}
        />
      )}
      {view === "code" && (
        <EnterEmailVerificationCodeForm
          email={email}
          onVerified={(code: string) => {
            setEmailVerificationCode(code);
            setView("password");
          }}
        />
      )}
      {view === "password" && (
        <EnterPasswordForm
          email={email}
          emailVerificationCode={emailVerificationCode}
          onSubmitted={async (password) => {
            // The account was created: sign the user in with the new credentials
            const signInResponse = await signIn("credentials", {
              email,
              password,
              redirect: false,
            });

            if (signInResponse?.error) {
              // Registration succeeded, but automatic login did not.
              router.push("/user/login");
            } else {
              setView("workspaceName");
            }
          }}
        />
      )}
      {view === "workspaceName" && (
        <EnterWorkspaceNameForm onSubmitted={() => setView("projectName")} />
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
