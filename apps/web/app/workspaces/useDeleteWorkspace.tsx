"use client";

import { useContext, useRef } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { getAPI, WorkspaceResponse } from "@app/api";
import {
  ToastContext,
  useConfirmationModal,
  useTranslation,
} from "@app/ui-components";

export const useDeleteWorkspace = () => {
  const router = useRouter();
  const { newToast } = useContext(ToastContext);
  const { t } = useTranslation();
  const {
    setConfirmationModalPending,
    showConfirmationModal,
    closeConfirmationModal,
  } = useConfirmationModal();

  const workspaceToDelete = useRef<WorkspaceResponse | null>(null);

  const deleteWorkspaceMutation = useMutation({
    mutationFn: async (workspace: WorkspaceResponse) => {
      const result = await getAPI().workspace.deleteWorkspace(workspace.id);
      if (result.status === "error") {
        throw new Error("Failed to delete workspace");
      }
      return result;
    },
    onSuccess: () => {
      newToast({
        msg: t("workspaces.deleteSuccess", {
          name: workspaceToDelete.current?.name ?? "",
        }),
        type: "success",
      });

      closeConfirmationModal();

      router.refresh();
    },
    onError: () => {
      newToast({
        msg: t("workspaces.deleteError"),
        type: "error",
      });

      setConfirmationModalPending(false);
    },
  });

  const deleteWorkspace = (workspace: WorkspaceResponse) => {
    workspaceToDelete.current = workspace;

    showConfirmationModal(
      {
        title: t("workspaces.deleteTitle"),
        data: workspace,
        body: <p>{t("workspaces.deleteConfirm", { name: workspace.name })}</p>,
      },
      {
        onConfirm: () => {
          setConfirmationModalPending(true);
          deleteWorkspaceMutation.mutate(workspace);
        },
      },
    );
  };

  return {
    deleteWorkspace,
  };
};
