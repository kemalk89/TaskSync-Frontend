import { useMutation } from "@tanstack/react-query";
import { SignupFormValues } from "./signup-form";
import { useContext } from "react";
import { ToastContext } from "../../../toast";
import { useTranslation } from "../../../i18n";

export const useSignup = () => {
  const { newToast } = useContext(ToastContext);
  const { t } = useTranslation();

  return useMutation({
    mutationFn: async (data: SignupFormValues) => {
      const response = await fetch("/user/signup/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      return response;
    },
    onSuccess: (response) => {
      if (!response.ok) {
        if (response.status === 500) {
          newToast({
            type: "error",
            msg: t("signup.technicalError"),
          });
        } else {
          newToast({
            type: "error",
            msg: t("signup.invalidEmailOrPassword"),
          });
        }
      } else {
        newToast({
          type: "success",
          msg: t("signup.success"),
        });
      }
    },
  });
};
