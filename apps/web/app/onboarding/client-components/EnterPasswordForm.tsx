"use client";

import { useState } from "react";
import { Formik, useFormikContext } from "formik";
import {
  Button,
  Form,
  FormControl,
  FormGroup,
  InputGroup,
} from "react-bootstrap";
import { InfoAlert } from "@app/ui-components";

const MIN_PASSWORD_LENGTH = 8;

const hasLowerCase = (value: string) => /[a-z]/.test(value);
const hasUpperCase = (value: string) => /[A-Z]/.test(value);
const hasNumber = (value: string) => /[0-9]/.test(value);
const hasSpecialCharacter = (value: string) => /[^a-zA-Z0-9]/.test(value);

type PasswordRequirement = {
  label: string;
  isFulfilled: (password: string) => boolean;
};

const PASSWORD_REQUIREMENTS: PasswordRequirement[] = [
  {
    label: `At least ${MIN_PASSWORD_LENGTH} characters`,
    isFulfilled: (password) => password.length >= MIN_PASSWORD_LENGTH,
  },
  {
    label: "At least one lower case character",
    isFulfilled: hasLowerCase,
  },
  {
    label: "At least one upper case character",
    isFulfilled: hasUpperCase,
  },
  {
    label: "At least one number",
    isFulfilled: hasNumber,
  },
  {
    label: "At least one special character",
    isFulfilled: hasSpecialCharacter,
  },
];

/**
 * Returns an error message if the password does not fulfill
 * the password requirements, otherwise `undefined`.
 */
const validatePassword = (password: string): string | undefined => {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return "Password has not enough complexity";
  }
  if (!hasLowerCase(password)) {
    return "Password has not enough complexity";
  }
  if (!hasUpperCase(password)) {
    return "Password has not enough complexity";
  }
  if (!hasNumber(password)) {
    return "Password has not enough complexity";
  }
  if (!hasSpecialCharacter(password)) {
    return "Password has not enough complexity";
  }
};

export const EnterPasswordForm = ({ email }: { email: string }) => {
  return (
    <div className="card p-4">
      <Formik<EnterPasswordFormValues>
        initialValues={{ password: "" }}
        validate={(values) => {
          const errors: Partial<EnterPasswordFormValues> = {};
          if (!values.password) {
            errors.password = "Required";
          } else {
            errors.password = validatePassword(values.password);
          }
          return errors;
        }}
        onSubmit={(values, { setSubmitting }) => {
          setSubmitting(true);

          // TODO: Call backend to set the password and complete the onboarding
          console.log("Set password", { email, values });
          setSubmitting(false);
        }}
      >
        <EnterPasswordFields />
      </Formik>
    </div>
  );
};

const EnterPasswordFields = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    values,
    errors,
    touched,
    handleSubmit,
    handleChange,
    handleBlur,
    isSubmitting,
  } = useFormikContext<EnterPasswordFormValues>();

  return (
    <Form onSubmit={handleSubmit}>
      <h2 className="text-center">Set your password</h2>

      <FormGroup className="mb-3 mt-4">
        <InputGroup hasValidation>
          <FormControl
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            isInvalid={touched.password && !!errors.password}
            placeholder="Password"
          />
          <Button
            type="button"
            variant="outline-secondary"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            <i
              className={showPassword ? "bi bi-eye-slash" : "bi bi-eye"}
              aria-hidden="true"
            />
          </Button>
          <FormControl.Feedback type="invalid">
            {touched.password && errors.password}
          </FormControl.Feedback>
        </InputGroup>
      </FormGroup>

      <ul
        className="list-unstyled small mb-3"
        aria-label="Password requirements"
      >
        {PASSWORD_REQUIREMENTS.map((requirement) => {
          const isFulfilled = requirement.isFulfilled(values.password);

          return (
            <li
              key={requirement.label}
              className={isFulfilled ? "text-success" : "text-secondary"}
            >
              <span aria-hidden="true">{isFulfilled ? "✓" : "•"}</span>{" "}
              {requirement.label}
            </li>
          );
        })}
      </ul>

      <div className="d-flex justify-content-center">
        <Button disabled={isSubmitting} type="submit" className="w-100">
          Continue
        </Button>
      </div>

      <div className="mt-2">
        <InfoAlert text='Mit einem Klick auf "Weiter" wird ein Account angelegt.' />
      </div>
    </Form>
  );
};

export type EnterPasswordFormValues = {
  password: string;
};
