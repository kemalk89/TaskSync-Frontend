"use client";

import { useQuery } from "@tanstack/react-query";
import { getAPI } from "@app/api";
import { Select } from "../../select";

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
      <span className="text-danger">
        Die Statusliste konnte nicht geladen werden.
      </span>
    );
  }

  if (isLoading) {
    return <span className="text-body-secondary">Loading...</span>;
  }

  return (
    <Select
      disabled={isSubmitting}
      value={currentStatusId?.toString() ?? ""}
      placeholder="Status auswählen..."
      onChange={(value) => onStatusChange(Number(value))}
      options={(statusList ?? []).map((s) => ({
        value: s.id.toString(),
        label: s.name,
      }))}
    />
  );
};
