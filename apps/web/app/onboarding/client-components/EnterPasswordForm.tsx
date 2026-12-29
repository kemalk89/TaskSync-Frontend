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
import { InfoAlert, useTranslation, TFunction } from "@app/ui-components";
import { useRegisterUser } from "./useRegisterUser";

const MIN_PASSWORD_LENGTH = 8;

const hasLowerCase = (value: string) => /[a-z]/.test(value);
const hasUpperCase = (value: string) => /[A-Z]/.test(value);
const hasNumber = (value: string) => /[0-9]/.test(value);
const hasSpecialCharacter = (value: string) => /[^a-zA-Z0-9]/.test(value);

type PasswordRequirement = {
  label: string;
  isFulfilled: (password: string) => boolean;
};

const getPasswordRequirements = (
  t: TFunction,
): PasswordRequirement[] => [
  {
    label: t("onboarding.passwordMinLength", { count: MIN_PASSWORD_LENGTH }),
    isFulfilled: (password) => password.length >= MIN_PASSWORD_LENGTH,
  },
  {
    label: t("onboarding.passwordLowerCase"),
    isFulfilled: hasLowerCase,
  },
  {
    label: t("onboarding.passwordUpperCase"),
    isFulfilled: hasUpperCase,
  },
  {
    label: t("onboarding.passwordNumber"),
    isFulfilled: hasNumber,
  },
  {
    label: t("onboarding.passwordSpecialChar"),
    isFulfilled: hasSpecialCharacter,
  },
];

/**
 * Returns an error message if the password does not fulfill
 * the password requirements, otherwise `undefined`.
 */
const validatePassword = (
  password: string,
  t: TFunction,
): string | undefined => {
  if (!password) {
    return t("common.required");
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return t("onboarding.passwordNotComplexEnough");
  }
  if (!hasLowerCase(password)) {
    return t("onboarding.passwordNotComplexEnough");
  }
  if (!hasUpperCase(password)) {
    return t("onboarding.passwordNotComplexEnough");
  }
  if (!hasNumber(password)) {
    return t("onboarding.passwordNotComplexEnough");
  }
  if (!hasSpecialCharacter(password)) {
    return t("onboarding.passwordNotComplexEnough");
  }
};

const EnterPasswordFields = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useTranslation();
  const {
    values,
    errors,
    touched,
    handleSubmit,
    handleChange,
    handleBlur,
    isSubmitting,
  } = useFormikContext<FormValues>();

  const passwordRequirements = getPasswordRequirements(t);

  return (
    <Form onSubmit={handleSubmit}>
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
            placeholder={t("onboarding.passwordPlaceholder")}
            autoComplete="new-password"
          />
          <Button
            type="button"
            variant="outline-secondary"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={
              showPassword
                ? t("onboarding.hidePassword")
                : t("onboarding.showPassword")
            }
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
        aria-label={t("onboarding.passwordRequirements")}
      >
        {passwordRequirements.map((requirement) => {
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

      <Button disabled={isSubmitting} type="submit" className="w-100">
        {t("common.continue")}
      </Button>

      <div className="mt-2">
        <InfoAlert text={t("onboarding.accountCreatedInfo")} />
      </div>
    </Form>
  );
};

type FormValues = {
  password: string;
};

export const EnterPasswordForm = ({
  email,
  emailVerificationCode,
  onSubmitted,
}: {
  email: string;
  emailVerificationCode: string;
  onSubmitted: (password: string) => void;
}) => {
  const registerUser = useRegisterUser();
  const { t } = useTranslation();

  return (
    <Formik<FormValues>
      initialValues={{ password: "" }}
      validate={(values) => {
        const errors: Partial<FormValues> = {};
        const validationResult = validatePassword(values.password, t);
        if (validationResult) {
          errors.password = validationResult;
        }
        return errors;
      }}
      onSubmit={(values, { setSubmitting }) => {
        setSubmitting(true);

        registerUser.mutate(
          { email, password: values.password, emailVerificationCode },
          {
            onSettled: () => setSubmitting(false),
            onSuccess: async (response) => {
              if (response.status === "success") {
                onSubmitted(values.password);
              }
            },
          },
        );
      }}
    >
      <EnterPasswordFields />
    </Formik>
  );
};
