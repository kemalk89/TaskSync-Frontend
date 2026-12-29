"use client";

import { ProjectTeam } from "./project-team";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ProjectBacklog } from "./project-backlog";
import { EditableLine } from "../../components/editable-content/editable-content";
import { useFetchProjectById, useUpdateProject } from "../project-hooks";
import { ProjectInfo } from "./project-info";
import { TabContentActiveSprint } from "./tab-content-active-sprint";
import { TabContentSprints } from "./tab-content-sprints";
import { useTranslation } from "../../i18n";

type Props = {
  projectId: number;
};

const TAB_BOARD = "board";
const TAB_TEAM = "team";
const TAB_BACKLOG = "backlog";
const TAB_SPRINTS = "sprints";
const TAB_HISTORY = "history";
const TAB_PROJECT_INFO = "projectInfo";

export const ProjectViewPage = ({ projectId }: Props) => {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || TAB_BOARD;

  const { mutate, isPending, isSuccess } = useUpdateProject({
    projectId,
    onSuccessHandler: () => reloadProject(),
  });
  const { data: projectResult, refetch: reloadProject } = useFetchProjectById(
    true,
    projectId,
  );

  return (
    <>
      <EditableLine
        as="h3"
        value={projectResult?.data?.title}
        validationMessage={t("common.titleRequiredValidation")}
        isSubmitting={isPending}
        isSuccess={isSuccess}
        onSubmit={(newTitle) => mutate({ title: newTitle })}
      />
      <ul className="nav nav-underline mb-4">
        <li className="nav-item">
          <Link
            className={`nav-link ${activeTab === TAB_BACKLOG ? "active" : ""}`}
            href={`?tab=${TAB_BACKLOG}`}
          >
            {t("projectView.tabs.backlog")}
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className={`nav-link ${activeTab === TAB_BOARD ? "active" : ""}`}
            href={`?tab=${TAB_BOARD}`}
          >
            {t("projectView.tabs.board")}
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className={`nav-link ${activeTab === TAB_SPRINTS ? "active" : ""}`}
            href={`?tab=${TAB_SPRINTS}`}
          >
            {t("projectView.tabs.sprints")}
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className={`nav-link ${activeTab === TAB_TEAM ? "active" : ""}`}
            href={`?tab=${TAB_TEAM}`}
          >
            {t("projectView.tabs.team")}
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className={`nav-link ${activeTab === TAB_HISTORY ? "active" : ""}`}
            href={`?tab=${TAB_HISTORY}`}
          >
            {t("projectView.tabs.history")}
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className={`nav-link ${activeTab === TAB_PROJECT_INFO ? "active" : ""}`}
            href={`?tab=${TAB_PROJECT_INFO}`}
          >
            {t("projectView.tabs.info")}
          </Link>
        </li>
      </ul>
      {activeTab === TAB_TEAM && <ProjectTeam project={projectResult?.data} />}
      {activeTab === TAB_BOARD && (
        <TabContentActiveSprint projectId={projectResult?.data?.id} />
      )}
      {activeTab === TAB_BACKLOG && (
        <ProjectBacklog project={projectResult?.data} />
      )}
      {activeTab === TAB_SPRINTS && <TabContentSprints projectId={projectId} />}
      {activeTab === TAB_HISTORY && (
        <div>{t("projectView.tabs.history")}</div>
      )}
      {activeTab === TAB_PROJECT_INFO && (
        <ProjectInfo project={projectResult?.data} />
      )}
    </>
  );
};
