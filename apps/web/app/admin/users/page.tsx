import { UsersPage } from "@app/ui-components";
import { Suspense } from "react";
import { isCurrentUserAdmin } from "../../page-utils";
import { getCurrentLanguage, getDictionary } from "../../dictionaries";

export default async function Page() {
  const isAdmin = await isCurrentUserAdmin();
  if (!isAdmin) {
    const lang = await getCurrentLanguage();
    const dict = await getDictionary(lang);
    return <p>{dict.common.notAuthorized}</p>;
  }

  return (
    <Suspense>
      <UsersPage />
    </Suspense>
  );
}
