import { ProjectResponse } from "@app/api";
import { UserName } from "../../components/user-name/user-name";
import { Button, Table } from "react-bootstrap";
import { AssignProjectManager } from "./assign-project-manager";
import { AssignTeamMember } from "./assign-team-member";
import { useTranslation } from "../../i18n";

type Props = {
  project?: ProjectResponse;
};

export const ProjectTeam = ({ project }: Props) => {
  const { t } = useTranslation();

  return (
    <>
      {!project?.projectManager && (
        <div className="mb-4">
          <div>{t("projectView.team.noProjectManager")}</div>
          {project && <AssignProjectManager projectId={Number(project.id)} />}
        </div>
      )}

      <div className="mb-4">
        <AssignTeamMember projectId={project?.id} />
      </div>

      <Table>
        <thead>
          <tr>
            <th>{t("projectView.team.name")}</th>
            <th>{t("projectView.team.roleInProject")}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {project?.projectManager && (
            <tr>
              <td>
                <UserName user={project?.projectManager} />
              </td>
              <td>{t("projectView.team.projectManagerRole")}</td>
              <td></td>
            </tr>
          )}
          {project?.projectMembers
            .filter((m) => m.userId !== project.projectManager?.id)
            .map((projectMember) => (
              <tr key={projectMember.userId}>
                <td>
                  <UserName user={projectMember.user} />
                </td>
                <td>{projectMember.role}</td>
                <td>
                  <Button size="sm">{t("common.view")}</Button>{" "}
                  <Button size="sm">{t("common.edit")}</Button>{" "}
                  <Button size="sm" variant="danger">
                    {t("common.delete")}
                  </Button>
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
    </>
  );
};
