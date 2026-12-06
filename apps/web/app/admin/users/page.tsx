import { UsersPage } from "@app/ui-components";
import { Suspense } from "react";
import { isCurrentUserAdmin } from "../../page-utils";

export default async function Page() {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) {
    return <p>You are not authorized to view this page!</p>;
  }

  return (
    <Suspense>
      <UsersPage />
    </Suspense>
  );
}
