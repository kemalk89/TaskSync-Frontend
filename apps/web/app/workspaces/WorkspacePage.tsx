"use client";

import { Alert } from "react-bootstrap";
import { IconInfoCircle, useTranslation } from "@app/ui-components";
import { WorkspaceResponse } from "@app/api";
import { WorkspacesTable } from "./WorkspacesTable";
import { NewWorkspaceDialog } from "./NewWorkspaceDialog";

export const WorkspacePage = ({
  workspaces,
}: {
  workspaces: WorkspaceResponse[];
}) => {
  const { t } = useTranslation();

  return (
    <div>
      <h2 className="d-flex justify-content-between">
        {t("navbar.workspaces")}
        <NewWorkspaceDialog />
      </h2>

      {workspaces.length === 0 && (
        <Alert variant="info">
          <IconInfoCircle /> Keine Workspaces vorhanden.
        </Alert>
      )}

      {workspaces.length > 0 && <WorkspacesTable workspaces={workspaces} />}
    </div>
  );
};
