"use client";

import { Button, Form } from "react-bootstrap";
import { Formik, useFormikContext } from "formik";
import { SixDigitCodeInput } from "@app/ui-lib";
import { useStartOnboarding } from "./useStartOnboarding";
import { useVerifyOnboardingCode } from "./useVerifyOnboardingCode";
import { useContext } from "react";
import { ToastContext, useTranslation } from "@app/ui-components";

const CODE_LENGTH = 6;

export const EnterEmailVerificationCodeForm = ({
  email,
  onVerified,
}: {
  email: string;
  onVerified: (code: string) => void;
}) => {
  const verifyOnboardingCode = useVerifyOnboardingCode();
  const { t } = useTranslation();

  return (
    <>
      <div className="mt-4">
        {t("onboarding.openInbox", { email })}
      </div>
      <Formik<EnterEmailVerificationCodeFormValues>
        initialValues={{ code: "" }}
        validate={(values) => {
          const errors: Partial<EnterEmailVerificationCodeFormValues> = {};
          if (!values.code) {
            errors.code = t("common.required");
          } else if (values.code.length < CODE_LENGTH) {
            errors.code = t("onboarding.verificationCodeIncomplete");
          }
          return errors;
        }}
        onSubmit={(values, { setSubmitting }) => {
          verifyOnboardingCode.mutate(
            { email, code: values.code },
            {
              onSuccess: (response) => {
                if (response.status === "success") {
                  onVerified(values.code);
                }
              },
              onSettled: () => {
                setSubmitting(false);
              },
            },
          );
        }}
      >
        <EnterEmailVerificationCodeFields email={email} />
      </Formik>
    </>
  );
};

const EnterEmailVerificationCodeFields = ({ email }: { email: string }) => {
  const startOnboarding = useStartOnboarding();
  const { newToast } = useContext(ToastContext);
  const { t } = useTranslation();
  const { values, errors, touched, handleSubmit, setFieldValue, isSubmitting } =
    useFormikContext<EnterEmailVerificationCodeFormValues>();

  const resendEmail = () => {
    startOnboarding.mutate(email, {
      onSuccess(response) {
        if (response.status === "success") {
          newToast({
            msg: t("onboarding.newCodeSent", { email }),
            type: "success",
          });
        }
      },
    });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <SixDigitCodeInput
        value={values.code}
        onChange={(code) => setFieldValue("code", code)}
        disabled={isSubmitting}
      />
      {touched.code && errors.code && (
        <div className="invalid-feedback d-block text-center">
          {errors.code}
        </div>
      )}
      <div className="d-flex justify-content-center mt-2">
        <Button type="submit" className="w-100" disabled={isSubmitting}>
          {t("onboarding.submitCode")}
        </Button>
      </div>

      <div className="d-flex justify-content-center align-items-center mt-4">
        {t("onboarding.didntReceiveEmail")}{" "}
        <Button
          type="button"
          variant="link"
          disabled={startOnboarding.isPending}
          onClick={resendEmail}
        >
          {t("onboarding.resendEmail")}
        </Button>
      </div>
    </Form>
  );
};

export type EnterEmailVerificationCodeFormValues = {
  code: string;
};
