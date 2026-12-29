import { ProjectResponse } from "@app/api";
import { TextEditorReadonly } from "../../texteditor/texteditor-readonly";
import { useFetchProjectById, useUpdateProject } from "../project-hooks";
import { TextDateRelative } from "../../text-date";
import { useTranslation } from "../../i18n";

type Props = {
  project?: ProjectResponse;
};

export const ProjectInfo = ({ project }: Props) => {
  const { t } = useTranslation();
  const { isPending, isSuccess, mutate } = useUpdateProject({
    projectId: project?.id,
    onSuccessHandler: () => reloadProject(),
  });

  const { data: projectResult, refetch: reloadProject } = useFetchProjectById(
    true,
    project?.id,
  );

  return projectResult?.data ? (
    <>
      <p>
        {t("projectView.info.createdBy", {
          username: projectResult?.data?.createdBy?.username ?? "",
        })}{" "}
        <TextDateRelative date={projectResult?.data?.createdDate} />
      </p>
      <h3>{t("common.description")}</h3>
      <TextEditorReadonly
        placeholder={t("common.noDescriptionYet")}
        content={projectResult.data.description}
        onSubmit={(newContent) =>
          mutate({
            description: JSON.stringify(newContent),
          })
        }
        isSubmitting={isPending}
        isSuccess={isSuccess}
      />
    </>
  ) : null;
};
