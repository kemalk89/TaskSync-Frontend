import { getAPI } from "@app/api";
import { ToastContext, useTranslation } from "@app/ui-components";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";

export const useVerifyOnboardingCode = () => {
  const { newToast } = useContext(ToastContext);
  const { t } = useTranslation();

  return useMutation({
    mutationFn: ({ email, code }: { email: string; code: string }) => {
      return getAPI().onboarding.verify(email, code);
    },
    onSuccess: (response) => {
      if (response.status === "error") {
        if (response.message === "INVALID_CODE") {
          newToast({
            msg: t("onboarding.codeInvalid"),
            type: "error",
          });
        } else if (response.message === "EMAIL_VERIFICATION_CODE_INVALID") {
          newToast({
            msg: t("onboarding.codeInvalid"),
            type: "error",
          });
        } else {
          newToast({
            msg: t("onboarding.codeVerifyError"),
            type: "error",
          });
        }
      }
    },
  });
};
