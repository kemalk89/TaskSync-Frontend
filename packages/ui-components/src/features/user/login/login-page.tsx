"use client";

import { Formik } from "formik";
import { LoginForm, LoginFormValues } from "./login-form";
import { Button } from "react-bootstrap";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useContext } from "react";
import { ToastContext } from "../../../toast";
import { useTranslation } from "../../../i18n";

export const LoginPage = () => {
  const router = useRouter();
  const { newToast } = useContext(ToastContext);
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const { t } = useTranslation();

  return (
    <div className="d-flex justify-content-center">
      <div style={{ width: "500px" }}>
        <div className="card p-4">
          <h2>{t("login.title")}</h2>
          <div className="mt-4">
            <Formik<LoginFormValues>
              initialValues={{
                email: "",
                password: "",
              }}
              validate={(values) => {
                const errors: Partial<LoginFormValues> = {};
                if (!values.email) {
                  errors.email = t("common.required");
                }
                if (!values.password) {
                  errors.password = t("common.required");
                }
                return errors;
              }}
              onSubmit={async (values) => {
                const response = await signIn("credentials", {
                  ...values,
                  redirect: false,
                });

                if (response.error) {
                  newToast({
                    type: "error",
                    msg: t("login.invalidCredentials"),
                  });
                } else {
                  router.push(callbackUrl);
                }
              }}
            >
              <LoginForm />
            </Formik>

            <div className="mt-3 mb-4">
              <Link href="/onboarding">{t("login.createNewAccount")}</Link>
            </div>

            <div className="d-flex align-items-center gap-3 my-4 text-body-secondary small">
              <hr className="flex-grow-1 m-0" />
              <span className="text-nowrap">{t("login.orSignInWith")}</span>
              <hr className="flex-grow-1 m-0" />
            </div>

            <Button
              variant="outline-dark"
              className="w-100"
              onClick={() =>
                signIn("auth0", {
                  redirectTo: `/onboarding?view=workspaceName&callbackUrl=${encodeURIComponent(
                    callbackUrl,
                  )}`,
                })
              }
            >
              Auth0
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
