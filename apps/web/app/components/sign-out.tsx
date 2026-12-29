"use client";

import { signOut } from "next-auth/react";
import { DropdownItem } from "react-bootstrap";
import { useTranslation } from "@app/ui-components";

export function SignOut() {
  const { t } = useTranslation();

  return (
    <DropdownItem as="button" onClick={() => signOut()}>
      {t("navbar.signOut")}
    </DropdownItem>
  );
}
