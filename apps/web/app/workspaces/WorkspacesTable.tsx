import { WorkspaceResponse } from "@app/api";
import { Button, Table } from "react-bootstrap";
import { useTranslation } from "@app/ui-components";
import { useDeleteWorkspace } from "./useDeleteWorkspace";

export const WorkspacesTable = ({
  workspaces,
}: {
  workspaces: WorkspaceResponse[];
}) => {
  const { t } = useTranslation();
  const { deleteWorkspace } = useDeleteWorkspace();

  return (
    <>
      <Table>
        <thead>
          <tr>
            <th>{t("workspaces.name")}</th>
            <th>{t("workspaces.owner")}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {workspaces.map((workspace) => (
            <tr key={workspace.id}>
              <td>{workspace.name}</td>
              <td></td>
              <td>
                <Button
                  variant="danger"
                  type="button"
                  onClick={() => deleteWorkspace(workspace)}
                >
                  {t("workspaces.delete")}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};
