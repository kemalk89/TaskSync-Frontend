"use client";

import { Formik } from "formik";
import { SignupForm, SignupFormValues } from "./signup-form";
import { useSignup } from "./use-signup";
import Link from "next/link";
import { useTranslation } from "../../../i18n";

export const SignupPage = () => {
  const signup = useSignup();
  const { t } = useTranslation();

  return (
    <div className="d-flex justify-content-center">
      <div style={{ width: "500px" }}>
        <h3>{t("signup.title")}</h3>
        <Formik<SignupFormValues>
          initialValues={{
            email: "",
            password: "",
          }}
          validate={(values) => {
            const errors: Partial<SignupFormValues> = {};
            if (!values.email) {
              errors.email = t("common.required");
            }
            if (!values.password) {
              errors.password = t("common.required");
            }
            return errors;
          }}
          onSubmit={(values, { setSubmitting }) => {
            setSubmitting(true);
            signup.mutate(values, {
              onSuccess: () => {
                setSubmitting(false);
              },
            });
          }}
        >
          <SignupForm />
        </Formik>
        <div className="mt-4">
          {t("signup.alreadyHaveAccountPrefix")}{" "}
          <Link href="/user/login">{t("signup.loginLink")}</Link>
        </div>
      </div>
    </div>
  );
};
