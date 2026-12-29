"use client";

import { ApiResponse, getAPI, ProjectResponse, TicketResponse } from "@app/api";
import { Formik, FormikProps } from "formik";
import { Ref, useEffect, useState } from "react";
import { Form, FormControl, FormGroup, FormLabel } from "react-bootstrap";
import { Select } from "../../select";
import { TicketIconBug, TicketIconStory, TicketIconTask } from "./ticket-icons";
import { UserName } from "../../components/user-name/user-name";
import { TextEditor } from "../../texteditor/texteditor";
import { useTextEditor } from "../../texteditor/use-texteditor";
import { SelectMulti } from "../../select-multi";
import { useTranslation } from "../../i18n";

interface Props {
  formRef: Ref<FormikProps<TicketFormValues>>;
  preselectedProjectId?: string;
  saveHandler: (
    project: TicketFormValues,
  ) => Promise<ApiResponse<TicketResponse>>;
  onSubmitStart: () => void;
  onSubmitFinished: (result: ApiResponse<TicketResponse>) => void;
}

export const TicketForm = ({
  formRef,
  preselectedProjectId,
  saveHandler,
  onSubmitStart,
  onSubmitFinished,
}: Props) => {
  const { t } = useTranslation();
  const [projects, setProjects] = useState<ProjectResponse[]>([]);
  const editor = useTextEditor({
    placeholder: t("common.descriptionPlaceholder"),
  });

  useEffect(() => {
    async function fetchProjects() {
      const projects = await getAPI().fetchProjects({
        pageNumber: 1,
        pageSize: 50,
      });

      if (projects.data && Array.isArray(projects.data.items)) {
        setProjects(projects.data.items);
      }
    }

    fetchProjects();
  }, []);

  const findProject = (projectId: string | undefined) => {
    if (!projectId) {
      return undefined;
    }

    const parsedProjectId = parseInt(projectId);

    return projects.find((p) => p.id === parsedProjectId);
  };

  const findLabelById = (labelId: string) => {
    return labelOptions.find((item) => labelId === item.value);
  };

  return (
    <Formik<TicketFormValues>
      innerRef={formRef}
      initialValues={{
        projectId: preselectedProjectId ?? "",
        type: "",
        title: "",
        assignee: "",
        labels: [],
      }}
      validate={(values) => {
        const errors: Partial<TicketFormValues> = {};
        if (!values.title) {
          errors.title = t("common.required");
        }
        if (!values.type) {
          errors.type = t("common.required");
        }
        if (!values.projectId) {
          errors.projectId = t("common.required");
        }
        return errors;
      }}
      onSubmit={async (values) => {
        onSubmitStart();
        const result = await saveHandler({
          ...values,
          description: JSON.stringify(editor?.getJSON() ?? {}),
        });
        onSubmitFinished(result);
      }}
    >
      {(formikProps) => (
        <Form onSubmit={formikProps.handleSubmit}>
          <FormGroup className="mb-3">
            <FormLabel htmlFor="type">
              {t("common.project")}{" "}
              <span className="required-field-asterisk">*</span>
            </FormLabel>
            <Select
              isInvalid={
                formikProps.touched.projectId && !!formikProps.errors.projectId
              }
              placeholder={t("tickets.form.selectProjectPlaceholder")}
              value={formikProps.values.projectId}
              onChange={(value) =>
                formikProps.setFieldValue("projectId", value)
              }
              options={projects.map((p) => ({
                value: p.id.toString(),
                label: p.title,
              }))}
            />
            <FormControl.Feedback type="invalid">
              {formikProps.touched.projectId && formikProps.errors.projectId}
            </FormControl.Feedback>
          </FormGroup>

          <FormGroup className="mb-3">
            <FormLabel htmlFor="title">
              {t("common.title")}{" "}
              <span className="required-field-asterisk">*</span>
            </FormLabel>
            <FormControl
              id="title"
              name="title"
              isInvalid={
                formikProps.touched.title && !!formikProps.errors.title
              }
              value={formikProps.values.title}
              onChange={formikProps.handleChange}
              onBlur={formikProps.handleBlur}
              autoFocus
            />
            <FormControl.Feedback type="invalid">
              {formikProps.touched.title && formikProps.errors.title}
            </FormControl.Feedback>
          </FormGroup>

          <FormGroup className="mb-3">
            <FormLabel htmlFor="type">
              {t("common.type")}{" "}
              <span className="required-field-asterisk">*</span>
            </FormLabel>
            <Select
              isInvalid={formikProps.touched.type && !!formikProps.errors.type}
              placeholder={t("tickets.form.typePlaceholder")}
              value={formikProps.values.type}
              onChange={(value) => formikProps.setFieldValue("type", value)}
              options={[
                {
                  value: "story",
                  label: <TicketIconStory />,
                },
                {
                  value: "task",
                  label: <TicketIconTask />,
                },
                {
                  value: "bug",
                  label: <TicketIconBug />,
                },
              ]}
            />
            <FormControl.Feedback type="invalid">
              {formikProps.touched.type && formikProps.errors.type}
            </FormControl.Feedback>
          </FormGroup>

          <FormGroup className="mb-3">
            <FormLabel htmlFor="labels">{t("common.labels")}</FormLabel>
            <SelectMulti
              value={formikProps.values.labels.map((v) => v.id)}
              onUnselect={(labelId) => {
                const currentLabels = formikProps.values.labels;
                const newLabels = currentLabels.filter(
                  (label) => label.id !== labelId,
                );
                formikProps.setFieldValue("labels", newLabels);
              }}
              onSelect={(labelId) => {
                const label = findLabelById(labelId);
                if (label) {
                  const currentLabels = formikProps.values.labels;
                  formikProps.setFieldValue("labels", [
                    ...currentLabels,
                    { id: labelId, text: label.label },
                  ]);
                }
              }}
              options={labelOptions}
            />
          </FormGroup>

          <FormGroup className="mb-3">
            <FormLabel htmlFor="assignee">
              {t("common.assignee")}
            </FormLabel>
            <Select
              placeholder={t("tickets.form.assigneePlaceholder")}
              value={formikProps.values.assignee}
              onChange={(value) =>
                formikProps.setFieldValue("assignee", value, false)
              }
              disabled={!findProject(formikProps.values.projectId)}
              options={
                findProject(formikProps.values.projectId)?.projectMembers.map(
                  (projectMember) => ({
                    label: <UserName user={projectMember.user} />,
                    value: projectMember.userId.toString(),
                  }),
                ) ?? []
              }
            />
          </FormGroup>

          <FormGroup className="mb-3">
            <FormLabel htmlFor="description">
              {t("common.description")}
            </FormLabel>
            <TextEditor editor={editor} />
          </FormGroup>
        </Form>
      )}
    </Formik>
  );
};

export interface TicketFormValues {
  projectId: string;
  type: string; // Bug, Story, Task
  title: string;
  assignee: string;
  description?: string;
  labels: {
    id: string;
    text: string;
  }[];
}

const labelOptions = [
  { value: "1", label: "Awaiting Deployment" },
  { value: "2", label: "Pair Programming" },
  { value: "3", label: "Quick Win" },
  { value: "4", label: "Functional Requirement" },
  { value: "5", label: "Needs Design" },
];
