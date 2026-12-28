import { getAPI } from "@app/api";
import { ToastContext } from "@app/ui-components";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";

export const useRegisterUser = () => {
  const { newToast } = useContext(ToastContext);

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
          msg: "Something went wrong in the onboarding process. Please try again later.",
          type: "error",
        });
      }
    },
  });
};
