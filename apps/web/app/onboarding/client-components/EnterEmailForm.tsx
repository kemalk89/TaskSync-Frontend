import Link from "next/link";
import { Formik } from "formik";
import { OnboardingForm, OnboardingFormValues } from "./OnboardingForm";
import { useStartOnboarding } from "./useStartOnboarding";

export const EnterEmailForm = ({
  onSubmitted,
}: {
  onSubmitted: (email: string) => void;
}) => {
  const startOnboarding = useStartOnboarding();

  return (
    <>
      <Formik<OnboardingFormValues>
        initialValues={{ email: "" }}
        validate={(values) => {
          const errors: Partial<OnboardingFormValues> = {};
          if (!values.email) {
            errors.email = "Required";
          }
          return errors;
        }}
        onSubmit={(values, { setSubmitting }) => {
          setSubmitting(true);
          startOnboarding.mutate(values.email, {
            onSuccess: (response) => {
              setSubmitting(false);

              if (response.status === "success") {
                onSubmitted(values.email);
              }
            },
          });
        }}
      >
        <OnboardingForm />
      </Formik>
      <hr />

      <div>
        Du hast bereits ein Konto? Hier geht&apos;s zum{" "}
        <Link href="/user/login">Login</Link>.
      </div>
    </>
  );
};
