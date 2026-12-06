"use client";

import { createContext, useContext } from "react";

export const CurrentUserRolesContext = createContext<{ roles: string[] }>({
  roles: [],
});

export const useCurrentUserRoles = () => {
  const { roles } = useContext(CurrentUserRolesContext);
  return {
    ...roles,
    isCurrentUserAdmin: () => {
      return roles.includes("ADMIN");
    },
  };
};
