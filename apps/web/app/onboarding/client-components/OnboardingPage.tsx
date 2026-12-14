"use client";

import { useState } from "react";
import { EnterEmailVerificationCodeForm } from "./EnterEmailVerificationCodeForm";
import { EnterPasswordForm } from "./EnterPasswordForm";
import { CardLayout } from "../../shared/layouts/CardLayout";
import { EnterEmailForm } from "./EnterEmailForm";

export const OnboardingPage = () => {
  const [view, setView] = useState<null | "code" | "password">(null);
  const [email, setEmail] = useState<string>("");

  const getTitle = () => {
    if (view === null) return "Los geht's";
    if (view === "code") return "Verify your email";
    if (view === "password") return "Set your password";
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
      {view === "password" && <EnterPasswordForm email={email} />}
    </CardLayout>
  );
};
