"use client";

import { useContext } from "react";
import { TicketIcon } from "../tickets/ticket-icons";
import { TicketComments } from "../ticket-comments/ticket-comments";
import { TicketSubtasks } from "../ticket-subtasks/ticket-subtasks";
import { useTranslation } from "../../i18n";
import { TextEditorReadonly } from "../../texteditor/texteditor-readonly";
import { EditableLine } from "../../components/editable-content/editable-content";
import {
  QueryClientContext,
  useMutation,
  useQuery,
} from "@tanstack/react-query";
import { getAPI } from "@app/api";
import {
  QUERY_KEY_PREFIX_FETCH_TICKETS,
  getQueryKeyFetchTicketById,
} from "../constants";
import { UpdateTicketCommand } from "../../../../api/src/request.models";
import { TextDateRelative } from "../../text-date";
import Link from "next/link";
import { Badge, Breadcrumb } from "react-bootstrap";
import { TicketStatusSelect } from "./ticket-status-select";
import { UserName } from "../../components/user-name/user-name";
import { ToastContext } from "../../toast";
import styles from "./styles.module.css";

type Props = {
  ticketId: number;
};

export const TicketViewPage = ({ ticketId }: Props) => {
  const { t } = useTranslation();
  const { data: ticketResult, refetch: reloadTicket } = useQuery({
    queryKey: getQueryKeyFetchTicketById(ticketId),
    queryFn: () => getAPI().fetchTicket(ticketId),
  });

  const queryClient = useContext(QueryClientContext);
  const { newToast } = useContext(ToastContext);

  const {
    mutate: updateTicket,
    isPending,
    isSuccess,
  } = useMutation({
    mutationFn: async (command: UpdateTicketCommand) => {
      await getAPI().patch.updateTicket(ticketId, command);
    },
    onSuccess: () => reloadTicket(),
  });

  const { mutate: updateTicketStatus, isPending: isStatusUpdatePending } =
    useMutation({
      mutationFn: async (statusId: number) => {
        const result = await getAPI().patch.updateTicket(ticketId, {
          statusId,
        });

        if (result.status === "error") {
          throw new Error(result.message);
        }
      },
      onSuccess: () => {
        reloadTicket();
        // Refresh ticket lists and boards, which also show the status
        queryClient?.invalidateQueries({
          queryKey: [QUERY_KEY_PREFIX_FETCH_TICKETS],
        });
        queryClient?.invalidateQueries({
          queryKey: ["fetchActiveSprint"],
        });
      },
      onError: () => {
        newToast({
          type: "error",
          msg: t("ticketView.statusChangeError"),
        });
      },
    });

  if (!ticketResult?.data) {
    return null;
  }

  return (
    <div>
      <Breadcrumb>
        <Breadcrumb.Item linkAs={Link} href="/projects">
          {t("navbar.projects")}
        </Breadcrumb.Item>
        <Breadcrumb.Item
          linkAs={Link}
          href={`/projects/${ticketResult.data.project.id}`}
        >
          {ticketResult.data.project.title}
        </Breadcrumb.Item>
        <Breadcrumb.Item active>{ticketResult.data.title}</Breadcrumb.Item>
      </Breadcrumb>
      <div className={styles.ticketLayout}>
        <main>
          <h3 style={{ display: "flex", gap: "8px" }}>
            <TicketIcon ticket={ticketResult.data} />
            <div className="flex-grow-1">
              <EditableLine
                as="div"
                validationMessage={t("common.titleRequiredValidation")}
                value={ticketResult.data.title}
                onSubmit={(newTitle) => updateTicket({ title: newTitle })}
                isSubmitting={isPending}
                isSuccess={isSuccess}
              />
            </div>
          </h3>
          {ticketResult.data.labels?.length > 0 && (
            <div>
              <h4>{t("common.labels")}</h4>
              {ticketResult.data.labels.map((i) => (
                <Badge key={i.id}>{i.text}</Badge>
              ))}
            </div>
          )}
          <div className="mt-4">
            <h4>{t("common.description")}</h4>
            <TextEditorReadonly
              placeholder={t("common.noDescriptionYet")}
              content={ticketResult.data.description}
              onSubmit={(newContent) =>
                updateTicket({
                  description: JSON.stringify(newContent),
                })
              }
              isSubmitting={isPending}
              isSuccess={isSuccess}
            />
          </div>
          {!ticketResult.data.parentId && (
            <div className="mt-4">
              <h4>{t("ticket.subtasks.title")}</h4>
              <TicketSubtasks ticket={ticketResult.data} />
            </div>
          )}
          <div className="mt-4">
            <h4>{t("ticketView.comments")}</h4>
            <TicketComments ticketId={ticketId as unknown as string} />
          </div>
        </main>
        <aside>
          <h4>{t("ticketView.details")}</h4>
          <dl className="mb-0">
            <dt>{t("common.status")}</dt>
            <dd className="mb-3">
              <TicketStatusSelect
                currentStatusId={ticketResult.data.Status?.id}
                isSubmitting={isStatusUpdatePending}
                onStatusChange={updateTicketStatus}
              />
            </dd>
            <dt>{t("common.assignee")}</dt>
            <dd className="mb-3">
              {ticketResult.data.assignee ? (
                <UserName user={ticketResult.data.assignee} />
              ) : (
                <span className="text-body-secondary">
                  {t("ticketView.unassigned")}
                </span>
              )}
            </dd>
            <dt>{t("ticketView.createdBy")}</dt>
            <dd className="mb-3">
              {ticketResult.data.createdBy?.username ?? t("common.unknown")}
            </dd>
            <dt>{t("ticketView.createdAt")}</dt>
            <dd className="mb-0">
              <TextDateRelative date={ticketResult.data.createdDate} />
            </dd>
          </dl>
        </aside>
      </div>
    </div>
  );
};
