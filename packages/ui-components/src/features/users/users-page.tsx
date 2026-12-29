"use client";

import { useEffect, useState } from "react";
import { getAPI, PagedResult, UserResponse } from "@app/api";
import { Button, Table } from "react-bootstrap";
import { Pagination } from "../pagination/pagination";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { UserName } from "../../components/user-name/user-name";
import { TextDate } from "../../text-date";
import { useTranslation } from "../../i18n";

export const UsersPage = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const [data, setData] = useState<PagedResult<UserResponse>>();

  const createQueryString = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);

    return params.toString();
  };

  useEffect(() => {
    const page = {
      pageSize: (searchParams.get("pageSize") || 10) as number,
      pageNumber: (searchParams.get("pageNumber") || 1) as number,
    };
    getAPI()
      .fetchUsers(page)
      .then((response) => setData(response.data));
  }, [searchParams]);

  return (
    <>
      <Table>
        <thead>
          <tr>
            <th>{t("users.table.name")}</th>
            <th>{t("users.table.email")}</th>
            <th>{t("users.table.source")}</th>
            <th>{t("users.table.roles")}</th>
            <th>{t("users.table.createdDate")}</th>
            <th>{t("users.table.modifiedDate")}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data?.items.map((user: UserResponse) => (
            <tr key={user.id}>
              <td>
                <UserName user={user} />
              </td>
              <td>{user.email}</td>
              <td>{user.externalSource}</td>
              <td>Todo</td>
              <td>
                <TextDate mode="short" date={user.createdDate} />
              </td>
              <td>
                {user.modifiedDate ? (
                  <TextDate mode="short" date={user.modifiedDate} />
                ) : (
                  "-"
                )}
              </td>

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
      {data && (
        <Pagination
          paged={data}
          onPageSelected={(pageNumber) =>
            router.replace(
              `${pathname}?${createQueryString("pageNumber", pageNumber.toString())}`,
            )
          }
        />
      )}
    </>
  );
};
