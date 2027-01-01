import { NewFormModal } from "@app/ui-components";
import { useState } from "react";
import { NewWorkspaceForm, NewWorkspaceFormValues } from "./NewWorkspaceForm";
import { useCreateWorkspace } from "../onboarding/client-components/useCreateWorkspace";
import { useRouter } from "next/navigation";

export const NewWorkspaceDialog = () => {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const createWorkspace = useCreateWorkspace();
  const [isSaving, setIsSaving] = useState(false);

  return (
    <NewFormModal<NewWorkspaceFormValues>
      modalSize="lg"
      title="Neuen Arbeitsbereich anlegen"
      buttonLabel="Neuen Arbeitsbereich anlegen"
      buttonDisabled={isSaving}
      open={dialogOpen}
      onOpenDialog={() => setDialogOpen(true)}
      onCloseDialog={() => setDialogOpen(false)}
    >
      {({ formRef }) => (
        <NewWorkspaceForm
          formRef={formRef}
          onSubmit={(values) => {
            setIsSaving(true);
            createWorkspace.mutate(
              {
                name: values.workspaceName,
              },
              {
                onSettled: () => setIsSaving(false),
                onSuccess: (response) => {
                  if (response.status === "success") {
                    setDialogOpen(false);
                    router.refresh();
                  }
                },
              },
            );
          }}
        />
      )}
    </NewFormModal>
  );
};
