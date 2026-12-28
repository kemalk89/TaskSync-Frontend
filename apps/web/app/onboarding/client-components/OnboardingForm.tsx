import { useFormikContext } from "formik";
import { Button, Form, FormControl, FormGroup } from "react-bootstrap";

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
          placeholder="Email Adresse eingeben"
        />
        <FormControl.Feedback type="invalid">
          {touched.email && errors.email}
        </FormControl.Feedback>
      </FormGroup>
      <Button disabled={isSubmitting} type="submit" className="w-100">
        Starten
      </Button>
    </Form>
  );
};

export type OnboardingFormValues = {
  email: string;
};
