"use client";

import Link from "next/link";
import { Button } from "react-bootstrap";
import { signIn } from "next-auth/react";
import { Formik } from "formik";
import { OnboardingForm, OnboardingFormValues } from "./OnboardingForm";
import { useState } from "react";
import { EnterEmailVerificationCodeForm } from "./EnterEmailVerificationCodeForm";
import { useStartOnboarding } from "./useStartOnboarding";

export const OnboardingPage = () => {
  const startOnboarding = useStartOnboarding();
  const [view, setView] = useState<null | "code">(null);
  const [email, setEmail] = useState<string>("");

  const renderOnboardingView = () => {
    return (
      <div className="card p-4">
        <h2>Los geht's</h2>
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

        <hr />

        <Button variant="outline-dark" onClick={() => signIn("auth0")}>
          Login mit Auth0
        </Button>

        <div>
          Du hast bereits ein Konto? Hier geht's zum{" "}
          <Link href="/user/login">Login</Link>.
        </div>
      </div>
    );
  };

  return (
    <div className="d-flex justify-content-center">
      {view === null && renderOnboardingView()}
      {view === "code" && <EnterEmailVerificationCodeForm email={email} />}
    </div>
  );
};
