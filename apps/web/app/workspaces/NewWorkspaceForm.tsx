import { FormControlTextField, useTranslation } from "@app/ui-components";
import { Formik, FormikProps } from "formik";
import { Ref } from "react";
import { Form } from "react-bootstrap";

type Props = {
  formRef: Ref<FormikProps<NewWorkspaceFormValues>>;
  onSubmit: (values: NewWorkspaceFormValues) => void;
};

export type NewWorkspaceFormValues = {
  workspaceName: string;
};

export const NewWorkspaceForm = ({ formRef, onSubmit }: Props) => {
  const { t } = useTranslation();

  return (
    <Formik<NewWorkspaceFormValues>
      innerRef={formRef}
      initialValues={{
        workspaceName: "",
      }}
      validate={(values) => {
        const errors: Partial<NewWorkspaceFormValues> = {};
        if (!values.workspaceName) {
          errors.workspaceName = t("common.required");
        }
        return errors;
      }}
      onSubmit={(values) => {
        onSubmit(values);
      }}
    >
      {(formikProps) => (
        <Form onSubmit={formikProps.handleSubmit}>
          <FormControlTextField
            fieldLabel={"Name des Arbeitsbereichs"}
            fieldName="workspaceName"
            formikProps={formikProps}
            autoFocus
            required
          />
        </Form>
      )}
    </Formik>
  );
};
