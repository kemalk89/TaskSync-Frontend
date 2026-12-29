import { useContext } from "react";
import { ToastContext } from "../../toast";
import { useConfirmationModal } from "../../components/confirmation-modal";
import { getAPI, TicketResponse } from "@app/api";
import { QueryClientContext } from "@tanstack/react-query";
import { QUERY_KEY_PREFIX_FETCH_TICKETS } from "../constants";
import { useTranslation } from "../../i18n";

/**
 * Provides method to delete a ticket:
 * - Display a confirmation dialog to the user
 * - If user confirms, the ticket will be deleted
 * - Displays confirmation message based on API response
 */
export const useDeleteTicketModal = () => {
  const queryClient = useContext(QueryClientContext);
  const { newToast } = useContext(ToastContext);
  const { t } = useTranslation();
  const {
    setConfirmationModalPending,
    showConfirmationModal,
    closeConfirmationModal,
  } = useConfirmationModal();

  const deleteTicket = (ticket: TicketResponse) => {
    showConfirmationModal(
      {
        title: t("tickets.deleteTitle"),
        data: ticket,
        body: <p>{t("tickets.deleteConfirm")}</p>,
      },
      {
        onConfirm: onConfirmDeleteTicket,
      }
    );
  };

  const onConfirmDeleteTicket = async (ticket: unknown) => {
    if (!ticket) {
      return;
    }

    const ticketId = (ticket as TicketResponse).id;
    if (ticketId) {
      try {
        setConfirmationModalPending(true);

        const result = await getAPI().deleteTicket(ticketId);
        if (result.status === "error") {
          newToast({
            msg: t("tickets.deleteErrorPermissions"),
            type: "error",
          });

          setConfirmationModalPending(false);
        } else {
          newToast({
            msg: t("tickets.deleteSuccess"),
            type: "success",
          });

          closeConfirmationModal();

          queryClient?.invalidateQueries({
            queryKey: [QUERY_KEY_PREFIX_FETCH_TICKETS],
          });
        }
      } catch {
        newToast({
          msg: t("tickets.deleteError"),
          type: "error",
        });

        setConfirmationModalPending(false);
      }
    }
  };

  return {
    deleteTicket,
  };
};
