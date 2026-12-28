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

export const OnboardingPage = () => {
  const router = useRouter();
  const [view, setView] = useState<
    null | "code" | "password" | "workspaceName" | "projectName"
  >(null);
  const [email, setEmail] = useState<string>("");
  const [emailVerificationCode, setEmailVerificationCode] = useState("");

  const getTitle = () => {
    if (view === null) return "Los geht's";
    if (view === "code") return "Verify your email";
    if (view === "password") return "Set your password";
    if (view === "workspaceName") return "Enter name of your Workspace";
    if (view === "projectName") return "Enter name of your first project";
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
            router.push(`/projects/${projectId}?tab=backlog`);
          }}
        />
      )}
    </CardLayout>
  );
};
