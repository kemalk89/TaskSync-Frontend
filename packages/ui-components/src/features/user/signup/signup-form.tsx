"use client";

import { useFormikContext } from "formik";
import {
  Button,
  Form,
  FormControl,
  FormGroup,
  FormLabel,
} from "react-bootstrap";
import { useTranslation } from "../../../i18n";

export const SignupForm = () => {
  const {
    values,
    errors,
    touched,
    handleSubmit,
    handleChange,
    handleBlur,
    isSubmitting,
  } = useFormikContext<SignupFormValues>();
  const { t } = useTranslation();

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup className="mb-3">
        <FormLabel htmlFor="email">{t("signup.email")}</FormLabel>
        <FormControl
          id="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          isInvalid={touched.email && !!errors.email}
        />
        <FormControl.Feedback type="invalid">
          {touched.email && errors.email}
        </FormControl.Feedback>
      </FormGroup>
      <FormGroup className="mb-3">
        <FormLabel htmlFor="password">{t("signup.password")}</FormLabel>
        <FormControl
          id="password"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          isInvalid={touched.password && !!errors.password}
        />
        <FormControl.Feedback type="invalid">
          {touched.password && errors.password}
        </FormControl.Feedback>
      </FormGroup>
      <Button type="submit" disabled={isSubmitting}>
        {t("signup.registerButton")}
      </Button>
    </Form>
  );
};

export interface SignupFormValues {
  email: string;
  password: string;
}
