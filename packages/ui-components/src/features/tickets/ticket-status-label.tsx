import { TicketResponse } from "@app/api";
import { Badge } from "react-bootstrap";
import { useTranslation } from "../../i18n";

export const getTicketStatusBadgeBg = (statusId?: number) => {
  if (statusId === 2) {
    return "info";
  }
  if (statusId === 3) {
    return "success";
  }
  return "secondary";
};

const TicketStatusBadge = ({
  statusId,
  statusName,
}: {
  statusId?: number;
  statusName: string;
}) => {
  return <Badge bg={getTicketStatusBadgeBg(statusId)}>{statusName}</Badge>;
};

export const TicketStatusLabel = ({ ticket }: { ticket: TicketResponse }) => {
  const { t } = useTranslation();

  if (ticket.Status) {
    return (
      <TicketStatusBadge
        statusId={ticket.Status.id}
        statusName={ticket.Status.name}
      />
    );
  }

  return <Badge bg={"secondary"}>{t("tickets.noStatus")}</Badge>;
};
