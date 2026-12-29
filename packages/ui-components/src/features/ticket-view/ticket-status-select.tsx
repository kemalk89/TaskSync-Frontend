"use client";

import { useQuery } from "@tanstack/react-query";
import { getAPI } from "@app/api";
import { Select } from "../../select";
import { useTranslation } from "../../i18n";

type Props = {
  currentStatusId?: number;
  isSubmitting?: boolean;
  onStatusChange: (statusId: number) => void;
};

/**
 * Dropdown to change the status of a ticket.
 */
export const TicketStatusSelect = ({
  currentStatusId,
  isSubmitting,
  onStatusChange,
}: Props) => {
  const { t } = useTranslation();
  const {
    data: statusList,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["ticketStatusList"],
    queryFn: async () => {
      const result = await getAPI().fetchTicketStatusList();

      if (result.status === "error") {
        throw new Error(result.message);
      }

      return result.data ?? [];
    },
  });

  if (isError) {
    return (
      <span className="text-danger">{t("ticketView.statusListLoadError")}</span>
    );
  }

  if (isLoading) {
    return <span className="text-body-secondary">{t("common.loading")}</span>;
  }

  return (
    <Select
      disabled={isSubmitting}
      value={currentStatusId?.toString() ?? ""}
      placeholder={t("ticketView.statusSelectPlaceholder")}
      onChange={(value) => onStatusChange(Number(value))}
      options={(statusList ?? []).map((s) => ({
        value: s.id.toString(),
        label: s.name,
      }))}
    />
  );
};
