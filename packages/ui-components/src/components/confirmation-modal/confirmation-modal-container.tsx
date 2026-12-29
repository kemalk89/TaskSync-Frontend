"use client";

import { ConfirmationModal } from "./confirmation-modal";
import { useConfirmationModal } from "./confirmation-modal-context";
import { useTranslation } from "../../i18n";

export const ConfirmationModalContainer = () => {
  const { show, current, callbacks, closeConfirmationModal } =
    useConfirmationModal();
  const { t } = useTranslation();

  return (
    <div className="confirmation-modal-container">
      <ConfirmationModal
        body={current?.body}
        data={current?.data}
        onConfirm={callbacks?.onConfirm}
        onCancel={() => {
          closeConfirmationModal();
          if (callbacks?.onCancel) {
            callbacks.onCancel();
          }
        }}
        confirmButtonDisabled={!!current?.isPending}
        confirmButtonText={t("common.delete")}
        title={current?.title}
        show={!!show}
      />
    </div>
  );
};
