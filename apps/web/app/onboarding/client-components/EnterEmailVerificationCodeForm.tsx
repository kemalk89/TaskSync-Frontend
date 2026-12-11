"use client";

import { Button } from "react-bootstrap";
import { useStartOnboarding } from "./useStartOnboarding";

export const EnterEmailVerificationCodeForm = ({
  email,
}: {
  email: string;
}) => {
  const startOnboarding = useStartOnboarding();

  return (
    <div>
      <h2>Verify your email</h2>
      <div>
        Open your email inbox ({email}) and enter the verification code:
      </div>
      <div>
        <input />
      </div>
      <Button type="submit">Submit Code</Button>

      <div>
        Didn't receive an email?{" "}
        <Button
          variant="link"
          disabled={startOnboarding.isPending}
          onClick={() => startOnboarding.mutate(email)}
        >
          Resend email
        </Button>
      </div>
    </div>
  );
};
