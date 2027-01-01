import { WorkspaceResponse } from "@app/api";
import { Button, Table } from "react-bootstrap";

export const WorkspacesTable = ({
  workspaces,
}: {
  workspaces: WorkspaceResponse[];
}) => {
  return (
    <>
      <Table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Owner</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {workspaces.map((workspace) => (
            <tr key={workspace.id}>
              <td>{workspace.name}</td>
              <td></td>
              <td>
                <Button variant="danger" type="button">
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};
