"use client";

import { useContext, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Alert } from "react-bootstrap";
import { IconInfoCircle } from "../../icons/icons";
import { useQuery } from "@tanstack/react-query";
import { getQueryKeyFetchActiveSprint } from "../constants";
import { getAPI, TicketResponse } from "@app/api";
import { TicketCardDraggable } from "../ticket-card/ticket-card";
import { Board, BoardColumn, SortResult } from "@app/ui-lib";
import { ToastContext } from "../../toast";
import { useTranslation } from "../../i18n";
import { useReorderBoardTickets } from "../project-hooks";

export const TabContentActiveSprint = ({
  projectId,
}: {
  projectId?: number;
}) => {
  const { newToast } = useContext(ToastContext);
  const { t } = useTranslation();
  const reorderBoardTickets = useReorderBoardTickets();

  const { data: activeSprint } = useQuery({
    enabled: !!projectId,
    queryKey: getQueryKeyFetchActiveSprint(projectId),
    queryFn: async () => {
      const response = await getAPI().get.fetchActiveSprint(projectId);
      if (
        response.status === "error" &&
        response.message === "RESOURCE_NOT_FOUND"
      ) {
        // no issues, the error is normal if no active sprint exists
      }

      return response;
    },
  });

  const [columns, setColumns] = useState<BoardColumn<TicketResponse>[]>([]);

  useQuery({
    queryKey: ["ticketStatusList"],
    queryFn: async () => {
      const result = await getAPI().fetchTicketStatusList();

      if (result.status === "error") {
        newToast({
          msg: t("tickets.loadStatusListError"),
          type: "error",
        });
      }

      const mapped: BoardColumn<TicketResponse>[] = (result.data ?? []).map(
        (col) => {
          let length = result.data?.length;
          if (!length) {
            length = 1;
          }
          const width = 100 / length;
          return {
            id: col.id.toString(),
            title: col.name,
            width: `${width}%`,
            workItems: [],
          };
        },
      );

      setColumns(mapped ?? []);

      return result.data;
    },
  });

  const [workItems, setWorkItems] = useState<TicketResponse[]>([]);
  const tickets = useMemo(
    () => activeSprint?.data?.tickets ?? [],
    [activeSprint?.data?.tickets],
  );

  useEffect(() => {
    if (tickets.length > 0) {
      setWorkItems(tickets);
    }
  }, [tickets]);

  const handleSort = (result: SortResult<TicketResponse>) => {
    // optimistic update of UI
    for (const wi of workItems) {
      const newPosition = result.targetListItems.findIndex(
        (i) => i.id === wi.id,
      );
      const found = result.targetListItems.find((i) => i.id === wi.id);

      if (found) {
        if (!wi.Status) {
          wi.Status = { id: Number(result.targetListId), name: "" };
        } else {
          wi.Status.id = Number(result.targetListId);
        }

        wi.position = newPosition;
      }
    }

    setWorkItems([...workItems.sort((a, b) => a.position - b.position)]);

    // call API
    if (projectId) {
      reorderBoardTickets.mutate({
        boardId: activeSprint?.data?.id,
        projectId,
        ticketOrder: result.targetListItems.map((ticket, index) => {
          return {
            ticketId: Number(ticket.id),
            position: index,
            statusId: Number(result.targetListId),
          };
        }),
      });
    }
  };

  const renderEmptyState = () => {
    return (
      <Alert variant="info">
        <p>
          <IconInfoCircle /> {t("projectView.noActiveBoard")}
        </p>
        <p>
          {t("projectView.noActiveBoardHintPrefix")}{" "}
          <Link href="?tab=backlog">{t("projectView.tabs.backlog")}</Link>{" "}
          {t("projectView.noActiveBoardHintSuffix")}
        </p>
      </Alert>
    );
  };

  if (!activeSprint?.data?.tickets) {
    return renderEmptyState();
  }

  return (
    <Board<TicketResponse>
      columns={columns.map((col) => ({
        ...col,
        workItems: workItems
          .map((wi) => ({
            ...wi,
            Status: wi.Status
              ? wi.Status
              : { id: Number(columns[0]!.id), name: columns[0]!.title }, // default
          }))
          .filter((wi) => wi.Status.id === Number(col.id)),
      }))}
      onSort={handleSort}
      renderItem={(workItem) => (
        <TicketCardDraggable
          identifier={workItem.id}
          ticket={tickets.find((t) => t.id === workItem.id)}
          onDelete={() => null}
        />
      )}
    />
  );
};
