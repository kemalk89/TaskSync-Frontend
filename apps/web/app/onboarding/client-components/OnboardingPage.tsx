"use client";

import { useState } from "react";
import { EnterEmailVerificationCodeForm } from "./EnterEmailVerificationCodeForm";
import { EnterPasswordForm } from "./EnterPasswordForm";
import { CardLayout } from "../../shared/layouts/CardLayout";
import { EnterEmailForm } from "./EnterEmailForm";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { EnterFirstProjectNameForm } from "./EnterFirstProjectNameForm";

export const OnboardingPage = () => {
  const router = useRouter();
  const [view, setView] = useState<null | "code" | "password" | "projectName">(
    null,
  );
  const [email, setEmail] = useState<string>("");

  const getTitle = () => {
    if (view === null) return "Los geht's";
    if (view === "code") return "Verify your email";
    if (view === "password") return "Set your password";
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
          onVerified={() => setView("password")}
        />
      )}
      {view === "password" && (
        <EnterPasswordForm
          email={email}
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
              setView("projectName");
            }
          }}
        />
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
