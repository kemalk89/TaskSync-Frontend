import Link from "next/link";
import { Formik } from "formik";
import { OnboardingForm, OnboardingFormValues } from "./OnboardingForm";
import { useStartOnboarding } from "./useStartOnboarding";
import { useTranslation } from "@app/ui-components";

export const EnterEmailForm = ({
  onSubmitted,
}: {
  onSubmitted: (email: string) => void;
}) => {
  const startOnboarding = useStartOnboarding();
  const { t } = useTranslation();

  return (
    <>
      <Formik<OnboardingFormValues>
        initialValues={{ email: "" }}
        validate={(values) => {
          const errors: Partial<OnboardingFormValues> = {};
          if (!values.email) {
            errors.email = t("common.required");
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
        {t("onboarding.alreadyHaveAccountPrefix")}{" "}
        <Link href="/user/login">{t("onboarding.loginLink")}</Link>.
      </div>
    </>
  );
};
