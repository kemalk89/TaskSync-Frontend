"use client";

import Link from "next/link";
import { Formik } from "formik";
import { OnboardingForm, OnboardingFormValues } from "./OnboardingForm";
import { useState } from "react";
import { EnterEmailVerificationCodeForm } from "./EnterEmailVerificationCodeForm";
import { EnterPasswordForm } from "./EnterPasswordForm";
import { useStartOnboarding } from "./useStartOnboarding";

export const OnboardingPage = () => {
  const startOnboarding = useStartOnboarding();
  const [view, setView] = useState<null | "code" | "password">(null);
  const [email, setEmail] = useState<string>("");

  const renderOnboardingView = () => {
    return (
      <div className="card p-4">
        <h2>Los geht&apos;s</h2>
        <div className="mt-4">
          <Formik<OnboardingFormValues>
            initialValues={{ email: "" }}
            validate={(values) => {
              const errors: Partial<OnboardingFormValues> = {};
              if (!values.email) {
                errors.email = "Required";
              }
              return errors;
            }}
            onSubmit={(values, { setSubmitting }) => {
              setSubmitting(true);
              startOnboarding.mutate(values.email, {
                onSuccess: (response) => {
                  setSubmitting(false);

                  if (response.status === "success") {
                    setView("code");
                    setEmail(values.email);
                  }
                },
              });
            }}
          >
            <OnboardingForm />
          </Formik>
        </div>

        <hr />

        <div>
          Du hast bereits ein Konto? Hier geht&apos;s zum{" "}
          <Link href="/user/login">Login</Link>.
        </div>
      </div>
    );
  };

  return (
    <div className="d-flex justify-content-center">
      <div style={{ width: "500px" }}>
        {view === null && renderOnboardingView()}
        {view === "code" && (
          <EnterEmailVerificationCodeForm
            email={email}
            onVerified={() => setView("password")}
          />
        )}
        {view === "password" && <EnterPasswordForm email={email} />}
      </div>
    </div>
  );
};
