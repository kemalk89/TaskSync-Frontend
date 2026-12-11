"use client";

import Link from "next/link";
import { Button } from "react-bootstrap";
import { signIn } from "next-auth/react";
import { Formik } from "formik";
import { OnboardingForm, OnboardingFormValues } from "./OnboardingForm";
import { getAPI } from "@app/api";
import { useContext } from "react";
import { ToastContext } from "@app/ui-components";

export const OnboardingPage = () => {
  const { newToast } = useContext(ToastContext);

  return (
    <div className="d-flex justify-content-center">
      <div>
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
          onSubmit={async (values) => {
            const response = await getAPI().onboarding.start(values.email);
            console.log(response);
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
    </div>
  );
};
