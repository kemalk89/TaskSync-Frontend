import { Table } from "react-bootstrap";
import { TicketResponse } from "@app/api";
import { useRouter } from "next/navigation";
import { TicketTitleWithLink } from "./ticket-title-with-link";
import { UserName } from "../../components/user-name/user-name";
import {
  MoreMenu,
  MoreMenuItem,
  MoreMenuItemDivider,
} from "../../components/more-menu/more-menu";
import { copyTextToClipboard } from "@app/utils";
import { IconThreeDots } from "../../icons/icons";
import Link from "next/link";
import { TicketStatusLabel } from "./ticket-status-label";
import { useTranslation } from "../../i18n";

type Props = {
  isLoading?: boolean;
  tickets?: TicketResponse[];
  onDeleteTicket: (ticket: TicketResponse) => void;
};

/**
 * Presentational component for the tickets table.
 */
export const TicketsTable = ({ isLoading, tickets, onDeleteTicket }: Props) => {
  const router = useRouter();
  const { t } = useTranslation();

  const handleCopyLinkToClipboard = async (url: string) => {
    const success = await copyTextToClipboard(url);
    if (success) {
      alert(t("common.linkCopied"));
    }
  };

  return (
    <>
      <Table>
        <thead>
          <tr>
            <th>{t("common.title")}</th>
            <th>{t("common.project")}</th>
            <th>{t("common.assignee")}</th>
            <th>{t("common.status")}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {!isLoading &&
            tickets?.map((ticket) => (
              <tr key={ticket.id}>
                <td>
                  <TicketTitleWithLink ticket={ticket} />
                </td>
                <td>
                  <Link href={`/projects/${ticket.project.id}`}>
                    {ticket.project.title}
                  </Link>
                </td>
                <td width="300">
                  <UserName user={ticket.assignee} />
                </td>
                <td>
                  <TicketStatusLabel ticket={ticket} />
                </td>
                <td width="50">
                  <MoreMenu button={<IconThreeDots />}>
                    <MoreMenuItem
                      onClick={() => router.push(`/tickets/${ticket.id}`)}
                    >
                      {t("common.open")}
                    </MoreMenuItem>
                    <MoreMenuItem
                      href={`/tickets/${ticket.id}`}
                      target="_blank"
                    >
                      {t("common.openInNewTab")}
                    </MoreMenuItem>
                    <MoreMenuItemDivider />
                    <MoreMenuItem
                      onClick={() =>
                        handleCopyLinkToClipboard(
                          `${window.location.origin}/tickets/${ticket.id}`,
                        )
                      }
                    >
                      {t("common.copyLink")}
                    </MoreMenuItem>
                    <MoreMenuItemDivider />
                    <MoreMenuItem onClick={() => onDeleteTicket(ticket)}>
                      {t("common.delete")}
                    </MoreMenuItem>
                  </MoreMenu>
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
      {isLoading && <span>{t("common.loading")}</span>}
    </>
  );
};
