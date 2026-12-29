import { getAPI } from "@app/api";
import { ToastContext, useTranslation } from "@app/ui-components";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";

export const useRegisterUser = () => {
  const { newToast } = useContext(ToastContext);
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (data: {
      email: string;
      password: string;
      emailVerificationCode: string;
    }) => {
      const { email, password, emailVerificationCode } = data;
      return getAPI().onboarding.register(
        email,
        password,
        emailVerificationCode,
      );
    },
    onSuccess: (response) => {
      if (response.status === "error") {
        newToast({
          msg: t("onboarding.genericError"),
          type: "error",
        });
      }
    },
  });
};
