"use client";

import { Button, Form } from "react-bootstrap";
import { TextEditor } from "../../texteditor/texteditor";
import { getAPI } from "@app/api";
import { useMutation, useQuery } from "@tanstack/react-query";
import { TextEditorReadonly } from "../../texteditor/texteditor-readonly";
import { UserName } from "../../components/user-name/user-name";
import { TextDateRelative } from "../../text-date";
import { IconTrash } from "../../icons/icons";
import { useContext, useState } from "react";
import { ToastContext } from "../../toast";
import { useConfirmationModal } from "../../components/confirmation-modal";
import { useTextEditor } from "../../texteditor/use-texteditor";
import { useTranslation } from "../../i18n";

type Props = {
  ticketId: string;
};

export const TicketComments = ({ ticketId }: Props) => {
  const { newToast } = useContext(ToastContext);
  const { t } = useTranslation();
  const [isEditorVisible, setIsEditorVisible] = useState(false);
  const {
    setConfirmationModalPending,
    showConfirmationModal,
    closeConfirmationModal,
  } = useConfirmationModal();

  const editor = useTextEditor({
    placeholder: t("comments.placeholder"),
  });

  const { data: commentsResponse, refetch: reloadComments } = useQuery({
    queryKey: ["load-comments", ticketId],
    queryFn: () => {
      return getAPI().fetchTicketComments(ticketId, {
        pageNumber: 1,
        pageSize: 10,
      });
    },
  });

  const { mutateAsync: saveComment, isPending: isPendingSaveComment } =
    useMutation({
      mutationFn: (comment: object) => {
        return getAPI().post.saveTicketComment(ticketId, comment);
      },
    });

  const { mutateAsync: deleteComment, isPending: isPendingDeleteComment } =
    useMutation({
      mutationFn: (commentId: string) => {
        return getAPI().deleteTicketComment(ticketId, commentId);
      },
    });

  const handleSaveComment = async () => {
    if (editor) {
      const comment = editor.getJSON();
      await saveComment(comment);
      reloadComments();
      editor.commands.setContent("");
      setIsEditorVisible(false);
    }
  };

  const onConfirmDeleteTicket = async (commentId: unknown) => {
    // note: state data cannot be used here because of stale closure problem
    if (!commentId) {
      return;
    }

    try {
      setConfirmationModalPending(true);

      const result = await deleteComment(commentId.toString());
      if (result.status === "error") {
        newToast({
          msg: t("comments.deleteErrorPermissions"),
          type: "error",
        });

        setConfirmationModalPending(false);
      } else {
        newToast({
          msg: t("comments.deleteSuccess"),
          type: "success",
        });

        closeConfirmationModal();
      }
    } catch {
      newToast({
        msg: t("comments.deleteError"),
        type: "error",
      });

      setConfirmationModalPending(false);
    }
  };

  const handleDeleteComment = (commentId: number) => {
    showConfirmationModal(
      {
        title: t("comments.deleteTitle"),
        body: <p>{t("comments.deleteConfirm")}</p>,
        data: commentId,
      },
      {
        onConfirm: onConfirmDeleteTicket,
      },
    );
  };

  const { items: comments } = commentsResponse?.data ?? {};

  return (
    <div>
      <div className="mb-4">
        {!isEditorVisible ? (
          <Form.Control
            type="text"
            placeholder={t("comments.placeholder")}
            onClick={() => {
              if (editor) {
                editor.commands.setContent("");
              }
              setIsEditorVisible(true);
            }}
          />
        ) : (
          <>
            <TextEditor editor={editor} />
            <div className="mt-2">
              <Button
                variant="primary"
                onClick={handleSaveComment}
                disabled={isPendingSaveComment}
              >
                {t("common.save")}
              </Button>
              <Button variant="light" onClick={() => setIsEditorVisible(false)}>
                {t("common.cancel")}
              </Button>
            </div>
          </>
        )}
      </div>
      {comments?.map((comment) => (
        <div
          key={comment.id}
          className={["mb-4", comment.isDeleted ? "text-secondary" : ""].join(
            " ",
          )}
        >
          <div className="d-flex align-items-center gap-2 mb-2">
            <UserName user={comment.createdBy} />
            <TextDateRelative date={comment.createdDate} />
          </div>

          {comment.isDeleted ? (
            <div>
              <i>{t("comments.deletedByAuthor")}</i>
            </div>
          ) : (
            <TextEditorReadonly content={comment.comment} />
          )}
          {!comment.isDeleted && (
            <Button
              title={t("comments.deleteTitle")}
              size="sm"
              variant="light"
              disabled={isPendingDeleteComment}
              onClick={() =>
                handleDeleteComment(comment.id as unknown as number)
              }
            >
              <IconTrash />
            </Button>
          )}
        </div>
      ))}
    </div>
  );
};
