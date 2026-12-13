"use client";

import { FormEvent, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { SixDigitCodeInput } from "@app/ui-lib";
import { useStartOnboarding } from "./useStartOnboarding";
import { useVerifyOnboardingCode } from "./useVerifyOnboardingCode";

export const EnterEmailVerificationCodeForm = ({
  email,
}: {
  email: string;
}) => {
  const startOnboarding = useStartOnboarding();
  const verifyOnboardingCode = useVerifyOnboardingCode();
  const [code, setCode] = useState("");
  const isCodeComplete = code.length === 6;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isCodeComplete || verifyOnboardingCode.isPending) {
      return;
    }

    verifyOnboardingCode.mutate({ email, code });
  };

  return (
    <Form className="card p-4" onSubmit={handleSubmit}>
      <h2 className="text-center">Verify your email</h2>
      <div>
        Open your email inbox ({email}) and enter the verification code:
      </div>
      <SixDigitCodeInput
        value={code}
        onChange={setCode}
        disabled={verifyOnboardingCode.isPending}
      />
      <div className="d-flex justify-content-center mt-2">
        <Button
          type="submit"
          disabled={!isCodeComplete || verifyOnboardingCode.isPending}
        >
          Submit Code
        </Button>
      </div>

      <div className="d-flex justify-content-center align-items-center mt-4">
        Didn&apos;t receive an email?{" "}
        <Button
          type="button"
          variant="link"
          disabled={startOnboarding.isPending}
          onClick={() => startOnboarding.mutate(email)}
        >
          Resend email
        </Button>
      </div>
    </Form>
  );
};
