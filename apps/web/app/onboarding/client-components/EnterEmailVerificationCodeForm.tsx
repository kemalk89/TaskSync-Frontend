"use client";

import { Button, Form } from "react-bootstrap";
import { Formik, useFormikContext } from "formik";
import { SixDigitCodeInput } from "@app/ui-lib";
import { useStartOnboarding } from "./useStartOnboarding";
import { useVerifyOnboardingCode } from "./useVerifyOnboardingCode";
import { useContext } from "react";
import { ToastContext } from "@app/ui-components";

const CODE_LENGTH = 6;

export const EnterEmailVerificationCodeForm = ({
  email,
  onVerified,
}: {
  email: string;
  onVerified: () => void;
}) => {
  const verifyOnboardingCode = useVerifyOnboardingCode();

  return (
    <div className="card p-4">
      <h2 className="text-center">Verify your email</h2>
      <div className="mt-4">
        Open your email inbox ({email}) and enter the verification code:
      </div>
      <Formik<EnterEmailVerificationCodeFormValues>
        initialValues={{ code: "" }}
        validate={(values) => {
          const errors: Partial<EnterEmailVerificationCodeFormValues> = {};
          if (!values.code) {
            errors.code = "Required";
          } else if (values.code.length < CODE_LENGTH) {
            errors.code = "The verification code is incomplete";
          }
          return errors;
        }}
        onSubmit={(values, { setSubmitting }) => {
          verifyOnboardingCode.mutate(
            { email, code: values.code },
            {
              onSuccess: (response) => {
                if (response.status === "success") {
                  onVerified();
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
    </div>
  );
};

const EnterEmailVerificationCodeFields = ({ email }: { email: string }) => {
  const startOnboarding = useStartOnboarding();
  const { newToast } = useContext(ToastContext);
  const { values, errors, touched, handleSubmit, setFieldValue, isSubmitting } =
    useFormikContext<EnterEmailVerificationCodeFormValues>();

  const resendEmail = () => {
    startOnboarding.mutate(email, {
      onSuccess(response) {
        if (response.status === "success") {
          newToast({
            msg: `Ein neuer Code wurde geschickt an ${email}. Bitte Email Postfach überprüfen.`,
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
          Submit Code
        </Button>
      </div>

      <div className="d-flex justify-content-center align-items-center mt-4">
        Didn&apos;t receive an email?{" "}
        <Button
          type="button"
          variant="link"
          disabled={startOnboarding.isPending}
          onClick={resendEmail}
        >
          Resend email
        </Button>
      </div>
    </Form>
  );
};

export type EnterEmailVerificationCodeFormValues = {
  code: string;
};
