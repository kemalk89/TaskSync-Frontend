import { CreateWorkspaceCommand, getAPI } from "@app/api";
import { ToastContext, useTranslation } from "@app/ui-components";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";

export const useCreateWorkspace = () => {
  const { newToast } = useContext(ToastContext);
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (data: CreateWorkspaceCommand) => {
      return getAPI().workspace.createWorkspace(data);
    },
    onSuccess: (response) => {
      if (response.status === "error") {
        newToast({
          msg: t("onboarding.workspaceCreateError"),
          type: "error",
        });
      }
    },
  });
};
