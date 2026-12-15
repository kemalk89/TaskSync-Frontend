import { InfoAlert } from "@app/ui-components";
import { Formik } from "formik";
import { Button, Form, FormControl, InputGroup } from "react-bootstrap";
import { useCreateProject } from "../../../../../packages/ui-components/src/features/project-hooks";

type FormValues = {
  projectName: string;
};

export const EnterFirstProjectNameForm = ({
  onSubmitted,
}: {
  onSubmitted: (projectId: number) => void;
}) => {
  const createProject = useCreateProject();

  return (
    <Formik<FormValues>
      initialValues={{ projectName: "" }}
      validate={(values) => {
        const errors: Partial<FormValues> = {};
        if (!values.projectName) {
          errors.projectName = "Required";
        }
        return errors;
      }}
      onSubmit={(values, { setSubmitting }) => {
        setSubmitting(true);
        createProject.mutate(
          { title: values.projectName },
          {
            onSettled: () => setSubmitting(false),
            onSuccess: (response) => {
              if (response.status === "success") {
                setSubmitting(false);
                onSubmitted(response.data!.id);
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
              name="projectName"
              value={values.projectName}
              onChange={handleChange}
              onBlur={handleBlur}
              isInvalid={!!errors.projectName}
            />
            <FormControl.Feedback type="invalid">
              {touched.projectName && errors.projectName}
            </FormControl.Feedback>
          </Form.Group>
          <Button type="submit" disabled={isSubmitting} className="w-100">
            Speichern
          </Button>
          <div className="mt-2">
            <InfoAlert text="Der Projektname kann später immer noch geändert werden. Ebenfalls können weitere Projekte angelegt werden." />
          </div>
        </Form>
      )}
    </Formik>
  );
};
