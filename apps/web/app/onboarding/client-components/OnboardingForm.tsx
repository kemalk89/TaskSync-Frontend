import { useFormikContext } from "formik";
import { Button, Form, FormControl, FormGroup } from "react-bootstrap";
import { useTranslation } from "@app/ui-components";

export const OnboardingForm = () => {
  const {
    values,
    errors,
    touched,
    handleSubmit,
    handleChange,
    handleBlur,
    isSubmitting,
  } = useFormikContext<OnboardingFormValues>();
  const { t } = useTranslation();

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup className="mb-3">
        <FormControl
          id="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          isInvalid={touched.email && !!errors.email}
          placeholder={t("onboarding.emailPlaceholder")}
        />
        <FormControl.Feedback type="invalid">
          {touched.email && errors.email}
        </FormControl.Feedback>
      </FormGroup>
      <Button disabled={isSubmitting} type="submit" className="w-100">
        {t("common.start")}
      </Button>
    </Form>
  );
};

export type OnboardingFormValues = {
  email: string;
};
