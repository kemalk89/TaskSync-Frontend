import { CreateWorkspaceCommand, getAPI } from "@app/api";
import { ToastContext } from "@app/ui-components";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";

export const useCreateWorkspace = () => {
  const { newToast } = useContext(ToastContext);

  return useMutation({
    mutationFn: (data: CreateWorkspaceCommand) => {
      return getAPI().workspace.createWorkspace(data);
    },
    onSuccess: (response) => {
      if (response.status === "error") {
        newToast({
          msg: "Could not create workspace. Something went wrong. Please try again later.",
          type: "error",
        });
      }
    },
  });
};
