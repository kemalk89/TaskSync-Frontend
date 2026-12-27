import { InfoAlert } from "@app/ui-components";
import { Formik } from "formik";
import { Button, Form, FormControl } from "react-bootstrap";
import { useCreateWorkspace } from "./useCreateWorkspace";
import { WorkspaceResponse } from "@app/api";

type FormValues = {
  workspaceName: string;
};

export const EnterWorkspaceNameForm = ({
  onSubmitted,
}: {
  onSubmitted: (workspace: WorkspaceResponse) => void;
}) => {
  const createWorkspace = useCreateWorkspace();

  return (
    <Formik<FormValues>
      initialValues={{ workspaceName: "" }}
      validate={(values) => {
        const errors: Partial<FormValues> = {};
        if (!values.workspaceName) {
          errors.workspaceName = "Required";
        }
        return errors;
      }}
      onSubmit={(values, { setSubmitting }) => {
        setSubmitting(true);
        createWorkspace.mutate(
          { name: values.workspaceName },
          {
            onSettled: () => setSubmitting(false),
            onSuccess: (response) => {
              if (response.status === "success") {
                setSubmitting(false);
                onSubmitted(response.data!);
              }
            },
          },
        );
      }}
    >
      {({
        values,
        touched,
        errors,
        handleChange,
        handleBlur,
        handleSubmit,
        isSubmitting,
      }) => (
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Control
              name="workspaceName"
              value={values.workspaceName}
              onChange={handleChange}
              onBlur={handleBlur}
              isInvalid={!!errors.workspaceName}
            />
            <FormControl.Feedback type="invalid">
              {touched.workspaceName && errors.workspaceName}
            </FormControl.Feedback>
          </Form.Group>
          <Button type="submit" disabled={isSubmitting} className="w-100">
            Weiter
          </Button>
          <div className="mt-2">
            <InfoAlert text="In einem Arbeitsbereich können Nutzer Projekte und Aufgaben verwalten. Jeder Arbeitsbereich ist in sich abgeschlossen: Seine Projekte und Aufgaben sind in anderen Arbeitsbereichen nicht sichtbar." />
          </div>
        </Form>
      )}
    </Formik>
  );
};
