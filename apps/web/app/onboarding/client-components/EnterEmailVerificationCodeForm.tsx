"use client";

import { Button, FormControl } from "react-bootstrap";
import { useStartOnboarding } from "./useStartOnboarding";

import styles from "./EnterEmailVerificationCodeForm.module.css";

export const EnterEmailVerificationCodeForm = ({
  email,
}: {
  email: string;
}) => {
  const startOnboarding = useStartOnboarding();

  return (
    <div className="card p-4">
      <h2 className="text-center">Verify your email</h2>
      <div>
        Open your email inbox ({email}) and enter the verification code:
      </div>
      <div className="d-flex justify-content-center mt-4">
        <FormControl className={styles.codeInput} />
        <FormControl className={styles.codeInput} />
        <FormControl className={styles.codeInput} />
        <FormControl className={styles.codeInput} />
        <FormControl className={styles.codeInput} />
        <FormControl className={styles.codeInput} />
      </div>
      <div className="d-flex justify-content-center mt-2">
        <Button type="submit">Submit Code</Button>
      </div>

      <div className="d-flex justify-content-center align-items-center mt-4">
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
