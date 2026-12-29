import { Button, Table } from "react-bootstrap";
import Link from "next/link";
import { ProjectResponse } from "@app/api";
import { UserName } from "../../components/user-name/user-name";
import { useRouter } from "next/navigation";
import { useTranslation } from "../../i18n";

type Props = {
  isLoading?: boolean;
  projects?: ProjectResponse[];
};

export const ProjectsTable = ({ isLoading, projects }: Props) => {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <>
      <Table>
        <thead>
          <tr>
            <th>{t("projects.table.name")}</th>
            <th>{t("projects.table.projectManager")}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {!isLoading &&
            projects?.map((project: ProjectResponse) => (
              <tr key={project.id}>
                <td>
                  <Link href={`/projects/${project.id}`}>{project.title}</Link>
                </td>
                <td width="300">
                  <UserName user={project.projectManager} />
                </td>
                <td width="180">
                  <Button
                    size="sm"
                    onClick={() => router.push(`/projects/${project.id}`)}
                  >
                    {t("common.view")}
                  </Button>{" "}
                  <Button size="sm">{t("common.edit")}</Button>{" "}
                  <Button size="sm" variant="danger">
                    {t("common.delete")}
                  </Button>
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
      {isLoading && <span>{t("common.loading")}</span>}
    </>
  );
};
