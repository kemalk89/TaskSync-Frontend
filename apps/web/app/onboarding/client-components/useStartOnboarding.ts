import { getAPI } from "@app/api";
import { ToastContext, useTranslation } from "@app/ui-components";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";

export const useStartOnboarding = () => {
  const { newToast } = useContext(ToastContext);
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (email: string) => {
      return getAPI().onboarding.start(email);
    },
    onSuccess: (response) => {
      if (response.status === "error") {
        if (response.message === "TOO_MANY_CODES_REQUESTED") {
          newToast({
            msg: t("onboarding.tooManyCodes"),
            type: "error",
          });
        } else if (response.message === "USER_ALREADY_EXISTS") {
          newToast({
            msg: t("onboarding.accountAlreadyRegistered"),
            type: "error",
          });
        } else {
          newToast({
            msg: t("onboarding.genericError"),
            type: "error",
          });
        }
      }
    },
  });
};
