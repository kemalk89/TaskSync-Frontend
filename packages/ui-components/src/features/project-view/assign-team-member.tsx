"use client";

import { Formik } from "formik";
import { NewFormModal } from "../../NewFormModal";
import { ProjectFormValues } from "../projects/project-form";
import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { QUERY_KEY_FETCH_USERS } from "../constants";
import { getAPI } from "@app/api";
import {
  Button,
  Form,
  FormControl,
  FormGroup,
  FormLabel,
} from "react-bootstrap";
import { Select } from "../../select";
import { UserName } from "../../components/user-name/user-name";
import { useTranslation } from "../../i18n";

type Props = {
  projectId?: number;
};

export const AssignTeamMember = ({ projectId }: Props) => {
  const { t } = useTranslation();
  const [dialogOpen, setDialogOpen] = useState(false);

  const {
    data: users,
    refetch,
    isLoading,
  } = useQuery({
    enabled: false,
    queryKey: QUERY_KEY_FETCH_USERS,
    queryFn: async () => {
      return await getAPI().fetchUsers({ pageNumber: 1, pageSize: 100 });
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: (projectManagerId: string) => {
      if (projectId) {
        return getAPI().patch.updateProject(projectId, {
          projectManagerId,
        });
      }

      return Promise.resolve(undefined);
    },
  });

  return (
    <NewFormModal<FormValues>
      title={t("projectView.assignTeamMember.title")}
      renderButton={() => {
        return (
          <Button
            onClick={() => {
              setDialogOpen(true);
              refetch();
            }}
          >
            {t("projectView.assignTeamMember.addButton")}
          </Button>
        );
      }}
      open={dialogOpen}
      onCloseDialog={() => setDialogOpen(false)}
    >
      {({ formRef, setIsSubmitting }) => (
        <Formik<FormValues>
          innerRef={formRef}
          initialValues={{
            userId: "",
            roleInProject: "",
          }}
          validate={(values) => {
            const errors: Partial<ProjectFormValues> = {};
            if (!values.userId) {
              errors.projectManagerId = t("common.required");
            }
            return errors;
          }}
          onSubmit={async (values) => {
            setIsSubmitting(true);
            await mutateAsync(values.userId);
            setIsSubmitting(false);
            setDialogOpen(false);
          }}
        >
          {({
            values,
            errors,
            touched,
            handleSubmit,
            handleChange,
            handleBlur,
            setFieldValue,
          }) => (
            <Form onSubmit={handleSubmit}>
              <FormGroup className="mb-3">
                <FormLabel htmlFor="userId">
                  {t("projectView.assignTeamMember.person")}{" "}
                  <span className="required-field-asterisk">*</span>
                </FormLabel>
                <Select
                  isInvalid={touched.userId && !!errors.userId}
                  placeholder={t("common.searchPersonPlaceholder")}
                  value={values.userId ? values.userId : ""}
                  disabled={isLoading}
                  onChange={(value) => setFieldValue("userId", value, false)}
                  options={
                    users?.data?.items
                      ? users.data.items.map((user) => ({
                          label: <UserName user={user} />,
                          value: user.id,
                        }))
                      : []
                  }
                />
                <FormControl.Feedback type="invalid">
                  {touched.userId && errors.userId}
                </FormControl.Feedback>
              </FormGroup>

              <FormGroup className="mb-3">
                <FormLabel htmlFor="roleInProject">
                  {t("projectView.assignTeamMember.roleInProject")}{" "}
                  <span className="required-field-asterisk">*</span>
                </FormLabel>
                <FormControl
                  id="roleInProject"
                  name="roleInProject"
                  placeholder={t("projectView.assignTeamMember.rolePlaceholder")}
                  value={values.roleInProject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={touched.roleInProject && !!errors.roleInProject}
                />
              </FormGroup>
            </Form>
          )}
        </Formik>
      )}
    </NewFormModal>
  );
};

type FormValues = {
  userId: string;
  roleInProject: string;
};
