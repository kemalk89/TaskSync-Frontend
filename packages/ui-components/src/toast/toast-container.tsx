"use client";

import { useContext, useEffect } from "react";
import { ToastContext } from "./toast-context";
import Toast from "react-bootstrap/Toast";
import BsToastContainer from "react-bootstrap/ToastContainer";
import { IconExclamationCircleFill } from "../icons/icons";
import { useTranslation } from "../i18n";

export const ToastContainer = () => {
  const { toastMessages, removeToast } = useContext(ToastContext);
  const { t } = useTranslation();

  useEffect(() => {
    toastMessages.forEach((msg) => {
      const durationInSeconds = msg.duration ?? 5000;
      if (durationInSeconds && durationInSeconds > 0) {
        const timeout = setTimeout(() => {
          removeToast(msg);
        }, durationInSeconds);

        return () => clearTimeout(timeout);
      }
    });
  }, [removeToast, toastMessages]);

  return (
    <BsToastContainer
      className="p-3"
      position="top-end"
      style={{
        zIndex: 1056, // with zIndex 1056, ensure toasts appear above modals
      }}
    >
      {toastMessages.map((toastMsg, i) => (
        <Toast key={i} onClose={() => removeToast(toastMsg)}>
          <Toast.Header>
            <strong className="me-auto">
              {toastMsg.type === "error" && (
                <>
                  <IconExclamationCircleFill className="u-fill-danger" />{" "}
                  {t("toast.error")}
                </>
              )}
              {toastMsg.type === "success" && (
                <>
                  <IconExclamationCircleFill className="u-fill-success" />{" "}
                  {t("toast.success")}
                </>
              )}
            </strong>
          </Toast.Header>
          <Toast.Body>
            {toastMsg.translationKey
              ? t(toastMsg.translationKey, toastMsg.translationParams)
              : toastMsg.msg}
          </Toast.Body>
        </Toast>
      ))}
    </BsToastContainer>
  );
};
